import React, { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import { parseEmail, DOMAIN } from '../utils/auth.js'

export default function AuthPage({ onBack, onSignedIn }) {
  const { signIn } = useApp()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const parsed = parseEmail(email)

  async function handleSubmit() {
    setError('')
    setLoading(true)
    try {
      await signIn(name, email, password)
      onSignedIn()
    } catch (err) {
      setError(err.message || 'Sign-in failed. Check your details and try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-5 bg-void">
      <div className="w-full max-w-[400px] bg-panel border border-gridline rounded-xl p-9 px-8">
        <div className="flex items-center gap-2.5 mb-7">
          <div className="w-2.5 h-2.5 rounded-full bg-sweep shadow-[0_0_8px_2px_rgba(57,255,136,0.6)]" />
          <span className="font-display font-semibold text-[16px]">CampusRadar</span>
        </div>
        <div className="font-display text-[22px] font-semibold mb-1.5">Sign in</div>
        <div className="text-textMuted text-[13px] mb-6">Use your college email to continue.</div>

        <Field label="Full name">
          <input className="field-input" value={name} onChange={e => setName(e.target.value)} placeholder="Varshini P" />
        </Field>
        <Field label="College email" hint={`Format: name.initial.year.dept@${DOMAIN}`}>
          <input className="field-input" value={email} onChange={e => setEmail(e.target.value)} placeholder={`varshini.p.2025.aiml@${DOMAIN}`} />
        </Field>
        <Field label="Password">
          <input className="field-input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" />
        </Field>

        {error && <div className="text-danger text-xs mt-2">{error}</div>}

        {parsed && (
          <div
            className="inline-flex items-center gap-1.5 mt-3.5 px-3 py-2 rounded-md text-xs font-mono border"
            style={parsed.isAdmin
              ? { color: '#FFB347', borderColor: '#FFB347', background: 'rgba(255,179,71,0.08)' }
              : { color: '#39FF88', borderColor: '#1f8a52', background: 'rgba(57,255,136,0.08)' }}
          >
            ● Detected role: {parsed.isAdmin ? 'CLUB ADMIN' : 'STUDENT'}
          </div>
        )}

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-sweep text-[#04140A] font-semibold text-sm py-3.5 rounded-md mt-5 hover:opacity-90 disabled:opacity-60"
        >
          {loading ? 'Signing in…' : 'Enter CampusRadar'}
        </button>
        <div className="mt-5 text-center text-[13px] text-textMuted">
          <span className="text-sweep cursor-pointer" onClick={onBack}>← Back</span>
        </div>
      </div>
    </div>
  )
}

function Field({ label, hint, children }) {
  return (
    <div className="mb-4">
      <label className="block text-[12px] text-textMuted mb-1.5 font-mono tracking-wide">{label}</label>
      {children}
      {hint && <div className="text-[11px] text-textFaint mt-1.5 font-mono">{hint}</div>}
    </div>
  )
}
