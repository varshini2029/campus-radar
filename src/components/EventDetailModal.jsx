import React from 'react'
import { useApp } from '../context/AppContext.jsx'
import { startDate, endDate, regCount, deadlineInfo, capacityColor, fmtDate, fmtTime, isClosed } from '../utils/eventHelpers.js'
import { CalendarIcon, PinIcon } from './EventCard.jsx'

export default function EventDetailModal({ event, onClose, onRegisterAttempt }) {
  const { currentUser } = useApp()
  if (!event) return null
  const dinfo = deadlineInfo(event)
  const count = regCount(event)
  const pct = Math.min(1, count / event.capacity)
  const registered = currentUser && event.registeredEmails?.includes(currentUser.email)
  const closed = isClosed(event)

  return (
    <div className="fixed inset-0 bg-[rgba(4,6,10,0.75)] backdrop-blur-sm flex items-center justify-center z-[100] p-5" onClick={onClose}>
      <div className="bg-panel border border-gridline rounded-xl w-full max-w-[520px] max-h-[86vh] overflow-y-auto scrollbar-thin p-7" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-start gap-3 mb-3">
          <span className="text-[10.5px] font-mono uppercase tracking-wide text-sweep bg-sweep/10 border border-sweepDim px-2 py-0.5 rounded">
            {event.club}
          </span>
          <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${dinfo.cls} ${dinfo.pulse ? 'animate-pulse-glow' : ''}`}>
            {dinfo.label}
          </span>
        </div>

        <h2 className="font-display text-[22px] font-semibold leading-snug mb-3">{event.title}</h2>

        <p className="text-textMuted text-[13.5px] leading-relaxed mb-5">
          {event.desc || 'No additional description was provided for this event.'}
        </p>

        <div className="flex flex-col gap-2 mb-5">
          <div className="flex items-center gap-2 text-[13px] text-textMuted"><CalendarIcon /> {fmtDate(startDate(event))} · {fmtTime(startDate(event))} – {fmtTime(endDate(event))}</div>
          <div className="flex items-center gap-2 text-[13px] text-textMuted"><PinIcon /> {event.venue}</div>
        </div>

        <div className="mb-6">
          <div className="h-[6px] bg-void rounded-full overflow-hidden mb-1.5">
            <div className="h-full rounded-full" style={{ width: `${pct * 100}%`, background: capacityColor(pct) }} />
          </div>
          <div className="flex justify-between text-[11.5px] text-textFaint font-mono">
            <span>{count}/{event.capacity} seats filled</span>
            <span>Deadline {fmtDate(new Date(event.deadline))}</span>
          </div>
        </div>

        <div className="flex gap-2.5">
          <button onClick={onClose} className="flex-1 bg-void border border-gridline text-textPrimary py-3 rounded-md text-[13.5px]">
            Close
          </button>
          {registered ? (
            <button disabled className="flex-1 bg-panelRaised text-sweep border border-sweepDim rounded-md py-3 text-[13.5px] font-semibold">
              ✓ Registered
            </button>
          ) : (
            <button
              disabled={closed}
              onClick={() => onRegisterAttempt(event.id)}
              className="flex-1 bg-sweep text-[#04140A] rounded-md py-3 text-[13.5px] font-semibold disabled:bg-panelRaised disabled:text-textFaint disabled:cursor-not-allowed"
            >
              {closed ? (event.capacity && count >= event.capacity ? 'Full' : 'Closed') : 'Register for this event'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
