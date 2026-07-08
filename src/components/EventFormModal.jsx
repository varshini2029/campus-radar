import React, { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import { CLUBS } from '../data/seedEvents.js'

export default function EventFormModal({ editingEvent, onClose }) {
  const { saveEvent, showToast } = useApp()
  const e = editingEvent
  const [title, setTitle] = useState(e?.title || '')
  const [desc, setDesc] = useState(e?.desc || '')
  const [club, setClub] = useState(e?.club || CLUBS[0])
  const [venue, setVenue] = useState(e?.venue || '')
  const [date, setDate] = useState(e?.date || '')
  const [time, setTime] = useState(e?.time || '')
  const [duration, setDuration] = useState(e?.duration || 2)
  const [capacity, setCapacity] = useState(e?.capacity || 50)
  const [deadline, setDeadline] = useState(e?.deadline || '')

  async function handleSave() {
    if (!title || !venue || !date || !time || !deadline) {
      showToast('Fill in all fields to save the event.')
      return
    }
    await saveEvent({ title, desc, club, venue, date, time, duration: Number(duration), capacity: Number(capacity), deadline }, e?.id)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-[rgba(4,6,10,0.75)] backdrop-blur-sm flex items-center justify-center z-[110] p-5">
      <div className="bg-panel border border-gridline rounded-xl w-full max-w-[560px] max-h-[86vh] overflow-y-auto scrollbar-thin p-7">
        <div className="font-display text-[17px] font-semibold mb-1">{e ? 'Edit event' : 'Create event'}</div>
        <div className="text-textMuted text-[12.5px] mb-5">This appears live on the student feed once saved.</div>

        <Field label="Event title"><input className="field-input" value={title} onChange={ev => setTitle(ev.target.value)} placeholder="e.g. Ignis Hackathon 2026" /></Field>
        <Field label="Description"><input className="field-input" value={desc} onChange={ev => setDesc(ev.target.value)} placeholder="Short description shown to students" /></Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Club">
            <select className="field-input" value={club} onChange={ev => setClub(ev.target.value)}>
              {CLUBS.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Venue"><input className="field-input" value={venue} onChange={ev => setVenue(ev.target.value)} placeholder="e.g. Main Auditorium" /></Field>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Date"><input type="date" className="field-input" value={date} onChange={ev => setDate(ev.target.value)} /></Field>
          <Field label="Time"><input type="time" className="field-input" value={time} onChange={ev => setTime(ev.target.value)} /></Field>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Duration (hours)"><input type="number" min="1" max="12" className="field-input" value={duration} onChange={ev => setDuration(ev.target.value)} /></Field>
          <Field label="Capacity"><input type="number" min="1" className="field-input" value={capacity} onChange={ev => setCapacity(ev.target.value)} /></Field>
        </div>

        <Field label="Registration deadline"><input type="datetime-local" className="field-input" value={deadline} onChange={ev => setDeadline(ev.target.value)} /></Field>

        <div className="flex gap-2.5 mt-5">
          <button onClick={onClose} className="flex-1 bg-void border border-gridline text-textPrimary py-3 rounded-md text-[13.5px]">Cancel</button>
          <button onClick={handleSave} className="flex-1 bg-sweep text-[#04140A] py-3 rounded-md text-[13.5px] font-semibold">Save event</button>
        </div>
      </div>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <div className="mb-3.5">
      <label className="block text-[12px] text-textMuted mb-1.5 font-mono tracking-wide">{label}</label>
      {children}
    </div>
  )
}
