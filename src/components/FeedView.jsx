import React from 'react'
import { useApp } from '../context/AppContext.jsx'
import EventCard from './EventCard.jsx'
import { sortEvents } from '../utils/eventHelpers.js'

export default function FeedView({ clubFilter, search, onOpenEvent }) {
  const { events } = useApp()

  const filtered = events.filter(e => {
    if (clubFilter !== 'all' && e.club !== clubFilter) return false
    if (search) {
      const q = search.toLowerCase()
      if (!e.title.toLowerCase().includes(q) && !e.club.toLowerCase().includes(q)) return false
    }
    return true
  })
  const list = sortEvents(filtered)

  return (
    <div>
      <div className="flex justify-between items-end mb-5.5 mb-5">
        <div>
          <div className="text-[22px] font-semibold font-display">Event Feed</div>
          <div className="text-textMuted text-[12.5px] mt-1 font-mono">
            TRACKING {list.length} EVENT{list.length !== 1 ? 'S' : ''} · {clubFilter === 'all' ? 'ALL CLUBS' : clubFilter.toUpperCase()}
          </div>
        </div>
      </div>
      {list.length === 0 ? (
        <Empty title="No signal in this range" sub="Try a different club filter or search term." />
      ) : (
        <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
          {list.map(e => <EventCard key={e.id} event={e} onOpen={() => onOpenEvent(e)} />)}
        </div>
      )}
    </div>
  )
}

export function Empty({ title, sub }) {
  return (
    <div className="text-center py-16 px-5 text-textFaint">
      <div className="text-textMuted text-[16px] mb-1.5 font-display">{title}</div>
      <div>{sub}</div>
    </div>
  )
}
