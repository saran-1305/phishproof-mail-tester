import React from 'react'

export default function Landing() {
  const params = new URLSearchParams(location.search)
  const token = params.get('token')
  return (
    <div className="card">
      <h3>This was a test 🚧</h3>
      <p>You clicked a simulated phishing link. No data was collected beyond basic metrics (time, IP, browser) for awareness reporting.</p>
      {token && <p className="muted">Token: {token}</p>}
      <ul>
        <li>Check the sender address carefully</li>
        <li>Hover links to see destination before clicking</li>
        <li>Report suspicious emails to IT</li>
      </ul>
    </div>
  )
}
