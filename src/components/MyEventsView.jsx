import React from 'react'
import { useApp } from '../context/AppContext.jsx'
import EventCard from './EventCard.jsx'
import { sortEvents } from '../utils/eventHelpers.js'
import { Empty } from './FeedView.jsx'

export default function MyEventsView({ onOpenEvent }) {
  const { myRegisteredEvents } = useApp()
  const mine = sortEvents(myRegisteredEvents())

  return (
    <div>
      <div className="mb-5">
        <div className="text-[22px] font-semibold font-display">My Events</div>
        <div className="text-textMuted text-[12.5px] mt-1 font-mono">
          {mine.length} REGISTRATION{mine.length !== 1 ? 'S' : ''} CONFIRMED
        </div>
      </div>
      {mine.length === 0 ? (
        <Empty title="You haven't registered for anything yet" sub="Head to the Event Feed to find something worth showing up for." />
      ) : (
        <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
          {mine.map(e => <EventCard key={e.id} event={e} onOpen={() => onOpenEvent(e)} />)}
        </div>
      )}
    </div>
  )
}
