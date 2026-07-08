import { NOW } from '../data/seedEvents.js'

export function startDate(e) { return new Date(`${e.date}T${e.time}`) }
export function endDate(e) { return new Date(startDate(e).getTime() + e.duration * 3600000) }
export function deadlineDate(e) { return new Date(e.deadline) }
export function regCount(e) { return (e.baseCount || 0) + (e.registeredEmails?.length || 0) }
export function isFull(e) { return regCount(e) >= e.capacity }
export function isClosed(e) { return NOW > deadlineDate(e) || isFull(e) }
export function isLive(e) { return NOW >= startDate(e) && NOW <= endDate(e) }

export function fmtDate(d) { return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) }
export function fmtTime(d) { return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) }

export function deadlineInfo(e) {
  if (isLive(e)) return { label: 'LIVE NOW', cls: 'text-sweep bg-sweep/10 border-sweepDim', pulse: true }
  const diffMs = deadlineDate(e) - NOW
  const diffH = diffMs / 3600000
  if (diffMs <= 0 || isFull(e)) {
    return { label: isFull(e) ? 'Full' : 'Closed', cls: 'text-danger bg-danger/10 border-danger/30' }
  }
  if (diffH <= 24) {
    const h = Math.max(1, Math.round(diffH))
    return { label: `Closes in ${h}h`, cls: 'text-amber bg-amber/10 border-amber/30' }
  }
  const d = Math.round(diffH / 24)
  return { label: `Closes in ${d}d`, cls: 'text-sweep bg-sweep/10 border-sweepDim' }
}

export function capacityColor(pct) {
  if (pct >= 1) return '#FF5C5C'
  if (pct >= 0.8) return '#FFB347'
  return '#39FF88'
}

// Sorts so events happening right now surface first, then soonest upcoming,
// then closed/full events sink to the bottom.
export function sortEvents(list) {
  return [...list].sort((a, b) => {
    const rank = (e) => (isLive(e) ? 0 : isClosed(e) ? 2 : 1)
    const ra = rank(a), rb = rank(b)
    if (ra !== rb) return ra - rb
    return startDate(a) - startDate(b)
  })
}
