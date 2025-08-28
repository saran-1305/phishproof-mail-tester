const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export async function createCampaign(payload) {
  const r = await fetch(`${API}/api/campaigns`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!r.ok) throw new Error('Failed to create campaign');
  return r.json();
}

export async function listCampaigns() {
  const r = await fetch(`${API}/api/campaigns`);
  return r.json();
}

export async function getCampaign(id) {
  const r = await fetch(`${API}/api/campaigns/${id}`);
  return r.json();
}
