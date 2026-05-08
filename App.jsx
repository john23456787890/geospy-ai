import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import SignIn from './components/SignIn'
import Navbar from './components/Navbar'
import HistoryPanel from './components/HistoryPanel'
import GeoSpy from './components/GeoSpy'

const HISTORY_KEY = 'geospy_history'

export default function App() {
  const [user,        setUser]        = useState(undefined) // undefined = still loading
  const [history,     setHistory]     = useState([])
  const [activePanel, setActivePanel] = useState(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      if (session?.user) loadHistory(session.user.id)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      if (session?.user) {
        loadHistory(session.user.id)
      } else {
        setHistory([])
        setActivePanel(null)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const loadHistory = (userId) => {
    try {
      const raw = localStorage.getItem(`${HISTORY_KEY}_${userId}`)
      if (raw) setHistory(JSON.parse(raw))
    } catch {}
  }

  const saveHistory = (userId, entries) => {
    try {
      localStorage.setItem(`${HISTORY_KEY}_${userId}`, JSON.stringify(entries))
    } catch {}
  }

  const handleNewSearch = (entry) => {
    if (!user) return
    const updated = [entry, ...history].slice(0, 50)
    setHistory(updated)
    saveHistory(user.id, updated)
  }

  // Loading splash
  if (user === undefined) {
    return (
      <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'#0a0a0f' }}>
        <span style={{ fontSize:'11px', letterSpacing:'4px', color:'#00ff9d' }}>◈ LOADING…</span>
      </div>
    )
  }

  if (!user) return <SignIn />

  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', padding:'0 16px' }}>
      <Navbar
        user={user}
        history={history}
        activePanel={activePanel}
        setActivePanel={setActivePanel}
      />
      {activePanel === 'history' && <HistoryPanel history={history} />}
      <GeoSpy onNewSearch={handleNewSearch} />
    </div>
  )
}
