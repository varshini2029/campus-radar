import React from 'react'
import { useApp } from '../context/AppContext.jsx'
import { regCount } from '../utils/eventHelpers.js'

export default function RegistrantsModal({ event, onClose }) {
  const { sendReminder } = useApp()
  const seedCount = event.baseCount || 0
  const real = event.registeredEmails || []

  return (
    <div className="fixed inset-0 bg-[rgba(4,6,10,0.75)] backdrop-blur-sm flex items-center justify-center z-[110] p-5" onClick={onClose}>
      <div className="bg-panel border border-gridline rounded-xl w-full max-w-[560px] max-h-[86vh] overflow-y-auto scrollbar-thin p-7" onClick={e => e.stopPropagation()}>
        <div className="font-display text-[17px] font-semibold mb-1">{event.title}</div>
        <div className="text-textMuted text-[12.5px] mb-5">{regCount(event)} of {event.capacity} seats filled</div>

        <div className="max-h-[280px] overflow-y-auto scrollbar-thin mb-2">
          {seedCount === 0 && real.length === 0 && (
            <div className="text-center py-8 text-textFaint text-[12.5px]">No one registered yet.</div>
          )}
          {Array.from({ length: seedCount }).map((_, i) => (
            <Row key={'seed'+i} initial="S" label={`Student ${i + 1} — pre-registered`} />
          ))}
          {real.map(email => (
            <Row key={email} initial={email.charAt(0).toUpperCase()} label={email} />
          ))}
        </div>

        <div className="flex gap-2.5 mt-5">
          <button onClick={onClose} className="flex-1 bg-void border border-gridline text-textPrimary py-3 rounded-md text-[13.5px]">Close</button>
          <button onClick={() => { sendReminder(event.id); onClose() }} className="flex-1 bg-sweep text-[#04140A] py-3 rounded-md text-[13.5px] font-semibold">Send reminder to all</button>
        </div>
      </div>
    </div>
  )
}

function Row({ initial, label }) {
  return (
    <div className="flex items-center gap-2.5 py-2.5 border-b border-gridlineSoft text-[13px] last:border-none">
      <div className="w-[26px] h-[26px] rounded-full bg-panelRaised border border-gridline flex items-center justify-center text-[11px] text-sweep">{initial}</div>
      {label}
    </div>
  )
}
