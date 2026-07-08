import React, { useState, useRef, useEffect } from 'react'
import { useApp } from '../context/AppContext.jsx'
import NotificationPanel from './NotificationPanel.jsx'

export default function TopBar({ tab, setTab, search, setSearch, onLogout }) {
  const { currentUser, notifications, markNotificationsRead } = useApp()
  const [notifOpen, setNotifOpen] = useState(false)
  const panelRef = useRef(null)
  const unread = notifications.filter(n => !n.read).length
  const isAdmin = currentUser.role === 'admin'

  useEffect(() => {
    function onClick(e) {
      if (panelRef.current && !panelRef.current.contains(e.target)) setNotifOpen(false)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  function toggleNotif() {
    const next = !notifOpen
    setNotifOpen(next)
    if (next) markNotificationsRead()
  }

  const tabs = [
    { key: 'feed', label: 'Event Feed' },
    { key: 'my-events', label: isAdmin ? 'My Postings' : 'My Events' },
    ...(isAdmin ? [{ key: 'manage', label: 'Manage' }] : []),
  ]

  return (
    <div className="flex items-center justify-between px-6.5 px-6 py-3.5 border-b border-gridline bg-panel sticky top-0 z-40">
      <div className="flex items-center gap-7">
        <div className="flex items-center gap-2 font-semibold text-[17px]">
          <div className="w-[9px] h-[9px] rounded-full bg-sweep shadow-[0_0_8px_2px_rgba(57,255,136,0.55)]" />
          <span className="font-display">CampusRadar</span>
        </div>
        <div className="flex gap-1">
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-3.5 py-2 rounded-md text-[13.5px] font-medium ${tab === t.key ? 'bg-panelRaised text-sweep' : 'text-textMuted hover:text-textPrimary'}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3.5">
        <div className="hidden md:flex items-center gap-2 bg-void border border-gridline rounded-md px-3 py-2 w-[220px]">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7C8B9B" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search events or clubs"
            className="bg-transparent outline-none text-textPrimary text-[13px] w-full"
          />
        </div>

        <div className="relative" ref={panelRef}>
          <button onClick={toggleNotif} className="relative w-9 h-9 rounded-md border border-gridline bg-void flex items-center justify-center text-textMuted hover:text-sweep hover:border-sweepDim">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>
            {unread > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-amber text-[#251500] text-[10px] font-bold min-w-[16px] h-4 rounded-full flex items-center justify-center px-1 font-mono">
                {unread}
              </span>
            )}
          </button>
          <NotificationPanel open={notifOpen} />
        </div>

        <div className="flex items-center gap-2.5 pl-2.5 border-l border-gridline">
          <div className="w-8 h-8 rounded-full bg-panelRaised border border-gridline flex items-center justify-center font-semibold text-[13px] text-sweep">
            {currentUser.name.charAt(0).toUpperCase()}
          </div>
          <div className="leading-tight hidden sm:block">
            <div className="text-[13px] font-medium">{currentUser.name}</div>
            <div className="text-[10.5px] text-textMuted font-mono uppercase tracking-wide">{isAdmin ? 'Club Admin' : 'Student'}</div>
          </div>
          <button onClick={onLogout} className="text-textFaint text-xs ml-1 hover:text-danger">Log out</button>
        </div>
      </div>
    </div>
  )
}
