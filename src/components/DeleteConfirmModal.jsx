import React from 'react'
import { useApp } from '../context/AppContext.jsx'

export default function DeleteConfirmModal({ event, onClose }) {
  const { deleteEvent } = useApp()
  return (
    <div className="fixed inset-0 bg-[rgba(4,6,10,0.75)] backdrop-blur-sm flex items-center justify-center z-[110] p-5">
      <div className="bg-panel border border-gridline rounded-xl w-full max-w-[440px] p-7">
        <div className="font-display text-[17px] font-semibold mb-1">Cancel this event?</div>
        <div className="text-textMuted text-[12.5px] mb-5">Registered students will be notified automatically. This can't be undone.</div>
        <div className="flex gap-2.5">
          <button onClick={onClose} className="flex-1 bg-void border border-gridline text-textPrimary py-3 rounded-md text-[13.5px]">Keep event</button>
          <button
            onClick={async () => { await deleteEvent(event.id); onClose() }}
            className="flex-1 bg-danger text-white py-3 rounded-md text-[13.5px] font-semibold"
          >
            Cancel event
          </button>
        </div>
      </div>
    </div>
  )
}
