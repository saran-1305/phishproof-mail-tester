import React, { useEffect, useState } from 'react'
import CampaignForm from './components/CampaignForm.jsx'
import CampaignList from './components/CampaignList.jsx'
import CampaignDetail from './components/CampaignDetail.jsx'
import Landing from './components/Landing.jsx'
import { listCampaigns, getCampaign } from './api.js'

export default function App() {
  const [view, setView] = useState('home') // 'home' | 'detail' | 'landing'
  const [items, setItems] = useState([])
  const [active, setActive] = useState(null)

  useEffect(() => {
    const isLanding = location.pathname.includes('/landing')
    if (isLanding) {
      setView('landing')
      return
    }
    refresh()
  }, [])

  async function refresh() {
    const data = await listCampaigns()
    setItems(data)
  }

  async function openDetail(c) {
    const full = await getCampaign(c._id)
    setActive(full)
    setView('detail')
  }

  return (
    <div className="container">
      {view === 'landing' ? (
        <Landing />
      ) : view === 'detail' ? (
        <CampaignDetail item={active} onBack={() => setView('home')} />
      ) : (
        <>
          <CampaignForm onCreated={() => { refresh() }} />
          <CampaignList items={items} onOpen={openDetail} />
        </>
      )}
    </div>
  )
}
