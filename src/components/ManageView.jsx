import React, { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import { startDate, regCount, deadlineDate, capacityColor, fmtDate, fmtTime } from '../utils/eventHelpers.js'
import { Empty } from './FeedView.jsx'
import EventFormModal from './EventFormModal.jsx'
import RegistrantsModal from './RegistrantsModal.jsx'
import DeleteConfirmModal from './DeleteConfirmModal.jsx'

export default function ManageView({ tabMode }) {
  const { events, currentUser } = useApp()
  const [formOpen, setFormOpen] = useState(false)
  const [editingEvent, setEditingEvent] = useState(null)
  const [registrantsEvent, setRegistrantsEvent] = useState(null)
  const [deletingEvent, setDeletingEvent] = useState(null)

  const mine = events.filter(e => e.createdBy === currentUser.email)

  return (
    <div>
      <div className="flex justify-between items-end mb-5">
        <div>
          <div className="text-[22px] font-semibold font-display">{tabMode === 'postings' ? 'My Postings' : 'Manage Events'}</div>
          <div className="text-textMuted text-[12.5px] mt-1 font-mono">
            {tabMode === 'postings' ? `${mine.length} EVENT${mine.length !== 1 ? 'S' : ''} CREATED BY YOU` : "CREATE, EDIT, AND TRACK YOUR CLUB'S EVENTS"}
          </div>
        </div>
        {tabMode !== 'postings' && (
          <button
            onClick={() => { setEditingEvent(null); setFormOpen(true) }}
            className="flex items-center gap-2 bg-sweep text-[#04140A] px-5 py-2.5 rounded-md text-[13.5px] font-semibold hover:opacity-90"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#04140A" strokeWidth="2.4"><path d="M12 5v14M5 12h14"/></svg>
            New event
          </button>
        )}
      </div>

      {mine.length === 0 ? (
        <Empty title="No events posted yet" sub='Click "New event" to put your club on the radar.' />
      ) : (
        mine.map(e => (
          <AdminRow
            key={e.id}
            event={e}
            onEdit={() => { setEditingEvent(e); setFormOpen(true) }}
            onDelete={() => setDeletingEvent(e)}
            onViewRegistrants={() => setRegistrantsEvent(e)}
          />
        ))
      )}

      {formOpen && (
        <EventFormModal
          editingEvent={editingEvent}
          onClose={() => setFormOpen(false)}
        />
      )}
      {registrantsEvent && (
        <RegistrantsModal event={registrantsEvent} onClose={() => setRegistrantsEvent(null)} />
      )}
      {deletingEvent && (
        <DeleteConfirmModal event={deletingEvent} onClose={() => setDeletingEvent(null)} />
      )}
    </div>
  )
}

function AdminRow({ event, onEdit, onDelete, onViewRegistrants }) {
  const count = regCount(event)
  const pct = count / event.capacity

  return (
    <div className="bg-panel border border-gridline rounded-xl p-4.5 p-4 mb-3">
      {pct >= 1 && (
        <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-[12.5px] mb-3.5 bg-danger/10 border border-danger/30 text-danger">
          ⛔ FULL — at capacity. Consider closing registration.
        </div>
      )}
      {pct >= 0.8 && pct < 1 && (
        <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-[12.5px] mb-3.5 bg-amber/10 border border-amber/30 text-amber">
          ⚠ Approaching capacity — consider a larger venue.
        </div>
      )}

      <div className="flex justify-between items-start gap-3">
        <div>
          <span className="text-[10.5px] font-mono uppercase tracking-wide text-sweep bg-sweep/10 border border-sweepDim px-2 py-0.5 rounded">{event.club}</span>
          <div className="font-display text-[16px] font-semibold mt-2">{event.title}</div>
          <div className="text-[12.5px] text-textMuted mt-1.5">{fmtDate(startDate(event))} · {fmtTime(startDate(event))} · {event.venue}</div>
        </div>
        <div className="flex gap-2">
          <button onClick={onEdit} title="Edit" className="w-9 h-9 rounded-md border border-gridline bg-void text-textMuted hover:text-sweep hover:border-sweepDim flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
          </button>
          <button onClick={onDelete} title="Cancel" className="w-9 h-9 rounded-md border border-gridline bg-void text-textMuted hover:text-danger hover:border-danger/40 flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>
          </button>
        </div>
      </div>

      <div className="mt-3.5">
        <div className="h-[5px] bg-void rounded-full overflow-hidden mb-1">
          <div className="h-full rounded-full" style={{ width: `${Math.min(100, pct * 100)}%`, background: capacityColor(pct) }} />
        </div>
        <div className="flex justify-between text-[11px] text-textFaint font-mono">
          <span>{count}/{event.capacity} registered</span>
          <span>Deadline {fmtDate(deadlineDate(event))}</span>
        </div>
      </div>

      <button onClick={onViewRegistrants} className="mt-3.5 flex items-center gap-1.5 text-textMuted text-xs hover:text-sweep">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>
        View registered students
      </button>
    </div>
  )
}
