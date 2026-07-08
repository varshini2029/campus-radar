import React from 'react'
import { useApp } from '../context/AppContext.jsx'
import { fmtDate, fmtTime } from '../utils/eventHelpers.js'

export default function NotificationPanel({ open }) {
  const { notifications } = useApp()
  if (!open) return null
  return (
    <div className="absolute top-[46px] right-0 w-[340px] max-h-[420px] overflow-y-auto scrollbar-thin bg-panelRaised border border-gridline rounded-[10px] z-50 shadow-2xl">
      <div className="px-4 py-3.5 border-b border-gridline text-[13px] font-semibold flex justify-between items-center">
        <span>Notifications</span>
        <span className="font-mono text-textFaint text-[11px]">{notifications.length} total</span>
      </div>
      {notifications.length === 0 ? (
        <div className="py-8 px-4 text-center text-textFaint text-[12.5px]">You're all caught up.</div>
      ) : notifications.map(n => (
        <div key={n.id} className={`px-4 py-3.5 border-b border-gridlineSoft text-[12.5px] last:border-none ${!n.read ? 'bg-sweep/[0.04]' : ''}`}>
          <div className="text-textPrimary leading-relaxed mb-1">{n.text}</div>
          <div className="text-textFaint text-[10.5px] font-mono">{fmtDate(n.time)} · {fmtTime(n.time)}</div>
        </div>
      ))}
    </div>
  )
}
