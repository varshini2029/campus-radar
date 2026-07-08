import React from 'react'
import { CLUBS } from '../data/seedEvents.js'

export default function Sidebar({ clubFilter, setClubFilter, hidden }) {
  if (hidden) return <div className="w-0" />
  return (
    <div className="w-[220px] hidden md:block p-6 px-4 border-r border-gridline min-h-[calc(100vh-61px)] flex-shrink-0">
      <div className="text-[11px] tracking-[0.12em] uppercase text-textFaint font-mono mb-3">Filter by club</div>
      <ClubItem label="All clubs" active={clubFilter === 'all'} onClick={() => setClubFilter('all')} />
      {CLUBS.map(c => (
        <ClubItem key={c} label={c} active={clubFilter === c} onClick={() => setClubFilter(c)} />
      ))}
    </div>
  )
}

function ClubItem({ label, active, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-2.5 px-2.5 py-2.5 rounded-md text-[13px] mb-0.5 cursor-pointer ${active ? 'bg-panel text-sweep' : 'text-textMuted hover:bg-panel hover:text-textPrimary'}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${active ? 'bg-sweep shadow-[0_0_6px_1px_rgba(57,255,136,0.6)]' : 'bg-textFaint'}`} />
      {label}
    </div>
  )
}
