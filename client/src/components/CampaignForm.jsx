import React, { useState } from 'react'
import { createCampaign } from '../api.js'

export default function CampaignForm({ onCreated }) {
  const [name, setName] = useState('August Test')
  const [subject, setSubject] = useState('Important: Verify your account info')
  const [fromName, setFromName] = useState('IT Support')
  const [fromEmail, setFromEmail] = useState('it-support@example.com')
  const [messageHtml, setMessageHtml] = useState('<p>We detected unusual activity. Please verify your account.</p>')
  const [recipients, setRecipients] = useState('alice@example.com\nbob@example.com')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    try {
      const payload = {
        name, subject, fromName, fromEmail, messageHtml,
        recipients: recipients.split(/\r?\n/).map(s => s.trim()).filter(Boolean)
      }
      const c = await createCampaign(payload)
      onCreated?.(c)
      alert('Campaign created' + (c.recipients?.length ? ` and ${c.recipients.length} emails queued.` : '.'))
    } catch (e) {
      alert(e.message || 'Failed')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className="card" onSubmit={submit}>
      <h3>Create Campaign</h3>
      <div className="row">
        <div style={{flex: 1, minWidth: 240}}>
          <label>Name</label>
          <input value={name} onChange={e => setName(e.target.value)} required />
        </div>
        <div style={{flex: 2, minWidth: 240}}>
          <label>Subject</label>
          <input value={subject} onChange={e => setSubject(e.target.value)} required />
        </div>
      </div>
      <div className="row">
        <div style={{flex: 1, minWidth: 240}}>
          <label>From name</label>
          <input value={fromName} onChange={e => setFromName(e.target.value)} required />
        </div>
        <div style={{flex: 1, minWidth: 240}}>
          <label>From email</label>
          <input value={fromEmail} onChange={e => setFromEmail(e.target.value)} required />
        </div>
      </div>
      <div>
        <label>Message (HTML allowed)</label>
        <textarea rows={5} value={messageHtml} onChange={e => setMessageHtml(e.target.value)} required />
        <div className="muted">A tracking pixel + link will be appended automatically.</div>
      </div>
      <div>
        <label>Recipients (one per line)</label>
        <textarea rows={4} value={recipients} onChange={e => setRecipients(e.target.value)} required />
      </div>
      <button disabled={busy}>{busy ? 'Creating…' : 'Create & Send'}</button>
    </form>
  )
}
