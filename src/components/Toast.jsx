import React from 'react'
import { useApp } from '../context/AppContext.jsx'

export default function Toast() {
  const { toast } = useApp()
  return (
    <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 bg-panelRaised border border-sweepDim text-sweep px-5 py-3 rounded-lg text-[13px] z-[200] transition-all duration-300 ${toast ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'}`}>
      {toast}
    </div>
  )
}
