import React from 'react'

export default function CampaignList({ items, onOpen }) {
  return (
    <div className="card">
      <h3>Campaigns</h3>
      <table>
        <thead>
          <tr>
            <th>Created</th>
            <th>Name</th>
            <th>Subject</th>
            <th>Stats</th>
          </tr>
        </thead>
        <tbody>
          {items.map(c => (
            <tr key={c._id} onClick={() => onOpen?.(c)} style={{cursor:'pointer'}}>
              <td>{new Date(c.createdAt).toLocaleString()}</td>
              <td>{c.name}</td>
              <td>{c.subject}</td>
              <td>
                <span className="pill">Total: {c.stats?.total ?? c.recipients?.length ?? 0}</span>{' '}
                <span className="pill">Opens: {c.stats?.opens ?? 0}</span>{' '}
                <span className="pill">Clicks: {c.stats?.clicks ?? 0}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
