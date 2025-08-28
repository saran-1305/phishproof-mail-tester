import React from 'react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';

function copy(text, label = 'Copied!') {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).catch(() => {});
  } else {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }
  console.log(label);
}

function clickLink(token) {
  return `${API}/t/${token}`;
}
function openPixel(token) {
  // cache-buster so opens always register
  return `${API}/o/${token}.gif?v=${Date.now()}`;
}

export default function CampaignDetail({ item, onBack }) {
  const copyAllClicks = () =>
    copy(item.recipients.map(r => clickLink(r.token)).join('\n'), 'All click links copied');
  const copyAllOpens = () =>
    copy(item.recipients.map(r => openPixel(r.token)).join('\n'), 'All open pixels copied');

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3>{item.name}</h3>
        <button onClick={onBack}>Back</button>
      </div>

      <div className="muted">{new Date(item.createdAt).toLocaleString()}</div>
      <p><strong>Subject:</strong> {item.subject}</p>
      <p><strong>From:</strong> {item.fromName} &lt;{item.fromEmail}&gt;</p>

      {item?.recipients?.length > 0 && (
        <div style={{ display: 'flex', gap: 8, margin: '8px 0 12px' }}>
          <button onClick={copyAllClicks}>Copy ALL Click Links</button>
          <button onClick={copyAllOpens}>Copy ALL Open Pixels</button>
        </div>
      )}

      <h4>Recipients</h4>
      <table>
        <thead>
          <tr>
            <th>Email</th>
            <th>Sent</th>
            <th>Opened</th>
            <th>Clicked</th>
            <th>Open Count</th>
            <th>Click Count</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {item.recipients.map(r => (
            <tr key={r.token}>
              <td>{r.email}</td>
              <td>{r.sentAt ? new Date(r.sentAt).toLocaleString() : '-'}</td>
              <td>{r.openedAt ? new Date(r.openedAt).toLocaleString() : '-'}</td>
              <td>{r.clickedAt ? new Date(r.clickedAt).toLocaleString() : '-'}</td>
              <td>{r.openCount ?? 0}</td>
              <td>{r.clickCount ?? 0}</td>
              <td>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  <button type="button"
                          onClick={() => copy(clickLink(r.token), 'Click link copied')}>
                    Copy Click
                  </button>
                  <button type="button"
                          onClick={() => copy(openPixel(r.token), 'Open pixel URL copied')}>
                    Copy Open
                  </button>
                  <button type="button"
                          onClick={() => window.open(clickLink(r.token), '_blank')}>
                    Test Click
                  </button>
                  <button type="button"
                          onClick={() => window.open(openPixel(r.token), '_blank')}>
                    Test Open
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
