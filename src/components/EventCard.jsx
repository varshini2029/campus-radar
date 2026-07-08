import React from 'react'
import { useApp } from '../context/AppContext.jsx'
import { startDate, regCount, deadlineInfo, capacityColor, fmtDate, fmtTime } from '../utils/eventHelpers.js'

export default function EventCard({ event, onOpen }) {
  const { currentUser } = useApp()
  const dinfo = deadlineInfo(event)
  const count = regCount(event)
  const pct = Math.min(1, count / event.capacity)
  const registered = currentUser && event.registeredEmails?.includes(currentUser.email)

  return (
    <div
      onClick={onOpen}
      className="bg-panel border border-gridline rounded-xl p-4.5 p-4 flex flex-col gap-2.5 cursor-pointer hover:border-sweepDim transition-colors"
    >
      <div className="flex justify-between items-start gap-2">
        <span className="text-[10.5px] font-mono uppercase tracking-wide text-sweep bg-sweep/10 border border-sweepDim px-2 py-0.5 rounded">
          {event.club}
        </span>
        <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${dinfo.cls} ${dinfo.pulse ? 'animate-pulse-glow' : ''}`}>
          {dinfo.label}
        </span>
      </div>

      <div className="font-display text-[16px] font-semibold leading-snug">{event.title}</div>

      <div className="flex items-center gap-1.5 text-[12.5px] text-textMuted">
        <CalendarIcon /> {fmtDate(startDate(event))} · {fmtTime(startDate(event))}
      </div>
      <div className="flex items-center gap-1.5 text-[12.5px] text-textMuted">
        <PinIcon /> {event.venue}
      </div>

      <div className="mt-0.5">
        <div className="h-[5px] bg-void rounded-full overflow-hidden mb-1">
          <div className="h-full rounded-full" style={{ width: `${pct * 100}%`, background: capacityColor(pct) }} />
        </div>
        <div className="flex justify-between text-[11px] text-textFaint font-mono">
          <span>{count}/{event.capacity} seats</span>
          <span>{Math.round(pct * 100)}% full</span>
        </div>
      </div>

      <div className="mt-1.5">
        {registered ? (
          <button disabled className="w-full bg-panelRaised text-sweep border border-sweepDim rounded-md py-2.5 text-[13px] font-semibold">
            ✓ Registered
          </button>
        ) : (
          <button
            onClick={(ev) => { ev.stopPropagation(); onOpen() }}
            className="w-full bg-sweep text-[#04140A] rounded-md py-2.5 text-[13px] font-semibold hover:opacity-90"
          >
            View details
          </button>
        )}
      </div>
    </div>
  )
}

export function CalendarIcon() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-70 flex-shrink-0"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
}
export function PinIcon() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-70 flex-shrink-0"><path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
}
