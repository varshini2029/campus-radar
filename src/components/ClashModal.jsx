import React from 'react'

export default function ClashModal({ text, onCancel, onConfirm }) {
  return (
    <div className="fixed inset-0 bg-[rgba(4,6,10,0.75)] backdrop-blur-sm flex items-center justify-center z-[110] p-5">
      <div className="bg-panel border border-gridline rounded-xl w-full max-w-[440px] p-7">
        <div className="font-display text-[17px] font-semibold mb-1">⚠ Schedule clash detected</div>
        <div className="text-textMuted text-[12.5px] mb-5 leading-relaxed">{text}</div>
        <div className="flex gap-2.5">
          <button onClick={onCancel} className="flex-1 bg-void border border-gridline text-textPrimary py-3 rounded-md text-[13.5px]">Cancel</button>
          <button onClick={onConfirm} className="flex-1 bg-sweep text-[#04140A] py-3 rounded-md text-[13.5px] font-semibold">Register anyway</button>
        </div>
      </div>
    </div>
  )
}
