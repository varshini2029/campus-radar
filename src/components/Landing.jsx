import React from 'react'
import { useApp } from '../context/AppContext.jsx'

export default function Landing({ onEnter }) {
  const { firebaseReady } = useApp()
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-5 py-10 bg-void">
      <div className="flex items-center gap-2 mb-7 font-mono text-[11px] tracking-[0.18em] uppercase text-sweep">
        <span className="w-1.5 h-1.5 rounded-full bg-sweep animate-pulse-glow shadow-[0_0_8px_2px_rgba(57,255,136,0.7)]" />
        10 clubs · one feed
      </div>

      <div className="w-16 h-16 rounded-2xl bg-panel border border-gridline flex items-center justify-center mb-7">
        <div className="w-3.5 h-3.5 rounded-full bg-sweep shadow-[0_0_16px_3px_rgba(57,255,136,0.5)]" />
      </div>

      <h1 className="font-display text-center leading-none text-[clamp(2.6rem,6vw,4.2rem)] tracking-tight">
        Campus<span className="text-sweep">Radar</span>
      </h1>
      <p className="mt-3.5 text-textMuted text-center text-[clamp(0.95rem,2vw,1.15rem)]">
        Track it right, no event out of sight.
      </p>

      <div className="mt-9 flex gap-3.5 flex-wrap justify-center">
        <button
          onClick={onEnter}
          className="flex items-center gap-2 bg-sweep text-[#04140A] font-semibold text-[15px] px-7 py-3.5 rounded-md hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(57,255,136,0.25)] transition"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14M13 5l7 7-7 7" stroke="#04140A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Sign in
        </button>
      </div>

      <div className="mt-14 text-textFaint text-[12px] text-center font-mono tracking-wide">
        RAJALAKSHMI ENGINEERING COLLEGE · {firebaseReady ? 'CONNECTED TO FIREBASE' : 'LOCAL DEMO MODE (add Firebase env vars to persist data)'}
      </div>
    </div>
  )
}
