import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import mongoose from 'mongoose';
import crypto from 'crypto';
import Campaign from './models.Campaign.js';
import { makeTransporter } from './mailer.js';

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

const {
  MONGO_URI = 'mongodb://127.0.0.1:27017/phishproof',
  PORT = 4000,
  APP_BASE_URL = 'http://localhost:4000',
  CLIENT_BASE_URL = 'http://localhost:5173',
} = process.env;

await mongoose.connect(MONGO_URI);
console.log('[mongo] connected');

const transporter = makeTransporter(process.env);

function transparentGif() {
  // 1x1 transparent GIF binary
  return Buffer.from(
    '47494638396101000100f00000ffffff00000021f90401000001002c00000000010001000002024401003b',
    'hex'
  );
}

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

// Create and send a campaign
app.post('/api/campaigns', async (req, res) => {
  try {
    const { name, subject, fromName, fromEmail, messageHtml, recipients } = req.body;
    if (!name || !subject || !fromName || !fromEmail || !messageHtml || !Array.isArray(recipients)) {
      return res.status(400).json({ error: 'Missing required fields.' });
    }

    const recs = recipients
      .map((e) => String(e).trim())
      .filter(Boolean)
      .map((email) => ({
        email,
        token: crypto.randomUUID(),
      }));

    const campaign = await Campaign.create({
      name, subject, fromName, fromEmail, messageHtml, recipients: recs
    });

    // Send emails (or dry-run log)
    for (const r of campaign.recipients) {
      const clickUrl = `${APP_BASE_URL}/t/${r.token}`;
      const pixelUrl = `${APP_BASE_URL}/o/${r.token}.gif`;

      const html = `
        <div style="font-family:sans-serif;">
          ${messageHtml}
          <p><a href="${clickUrl}">Verify your account</a></p>
          <img src="${pixelUrl}" alt="" width="1" height="1" style="display:none;" />
        </div>
      `;

      if (transporter) {
        try {
          await transporter.sendMail({
            from: { name: fromName, address: fromEmail },
            to: r.email,
            subject,
            html
          });
          r.sentAt = new Date();
        } catch (e) {
          console.error('[mailer] send failed for', r.email, e?.message);
        }
      } else {
        console.log('[DRY RUN] Would send to:', r.email);
        console.log('Subject:', subject);
        console.log('Preview HTML (first 120 chars):', html.replace(/\s+/g, ' ').slice(0, 120) + '...');
        r.sentAt = new Date();
      }
    }

    await campaign.save();
    res.status(201).json(campaign);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// List campaigns with aggregate stats
app.get('/api/campaigns', async (_req, res) => {
  const list = await Campaign.find().sort({ createdAt: -1 }).lean();
  const withStats = list.map((c) => {
    const total = c.recipients.length;
    const opens = c.recipients.filter(r => r.openCount > 0).length;
    const clicks = c.recipients.filter(r => r.clickCount > 0).length;
    return { ...c, stats: { total, opens, clicks } };
  });
  res.json(withStats);
});

// Get single campaign
app.get('/api/campaigns/:id', async (req, res) => {
  const c = await Campaign.findById(req.params.id).lean();
  if (!c) return res.status(404).json({ error: 'Not found' });
  const total = c.recipients.length;
  const opens = c.recipients.filter(r => r.openCount > 0).length;
  const clicks = c.recipients.filter(r => r.clickCount > 0).length;
  res.json({ ...c, stats: { total, opens, clicks } });
});

// Open tracking pixel
app.get('/o/:token.gif', async (req, res) => {
  try {
    const { token } = req.params;
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    const ua = req.headers['user-agent'] || '';
    const c = await Campaign.findOne({ 'recipients.token': token });
    if (c) {
      const r = c.recipients.find(x => x.token === token);
      r.openCount += 1;
      if (!r.openedAt) r.openedAt = new Date();
      if (!r.uaOpen) r.uaOpen = ua;
      if (!r.ipOpen) r.ipOpen = String(ip);
      await c.save();
    }
    res.set('Content-Type', 'image/gif');
    res.send(transparentGif());
  } catch (e) {
    res.set('Content-Type', 'image/gif');
    res.send(transparentGif());
  }
});

// Click tracking + redirect to client landing page
app.get('/t/:token', async (req, res) => {
  try {
    const { token } = req.params;
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    const ua = req.headers['user-agent'] || '';
    const c = await Campaign.findOne({ 'recipients.token': token });
    if (c) {
      const r = c.recipients.find(x => x.token === token);
      r.clickCount += 1;
      if (!r.clickedAt) r.clickedAt = new Date();
      if (!r.uaClick) r.uaClick = ua;
      if (!r.ipClick) r.ipClick = String(ip);
      await c.save();
    }
    const dest = `${CLIENT_BASE_URL}/landing?token=${encodeURIComponent(token)}`;
    res.redirect(dest);
  } catch (e) {
    res.redirect(CLIENT_BASE_URL || '/');
  }
});

app.listen(Number(PORT), () => {
  console.log(`[server] http://localhost:${PORT}`);
});
