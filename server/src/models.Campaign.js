import mongoose from 'mongoose';

const RecipientSchema = new mongoose.Schema({
  email: { type: String, required: true },
  token: { type: String, required: true, index: true },
  sentAt: Date,
  openedAt: Date,
  clickedAt: Date,
  openCount: { type: Number, default: 0 },
  clickCount: { type: Number, default: 0 },
  uaOpen: String,
  uaClick: String,
  ipOpen: String,
  ipClick: String
}, { _id: false });

const CampaignSchema = new mongoose.Schema({
  name: { type: String, required: true },
  subject: { type: String, required: true },
  fromName: { type: String, required: true },
  fromEmail: { type: String, required: true },
  messageHtml: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  recipients: [RecipientSchema]
});

export default mongoose.model('Campaign', CampaignSchema);
