export const DOMAIN = 'rajalakshmi.edu.in'

// Parses a college email and detects role from its format:
//   student: name.initial.year.dept@rajalakshmi.edu.in
//   admin:   name.initial.year.dept.admin@rajalakshmi.edu.in
export function parseEmail(raw) {
  const email = (raw || '').trim().toLowerCase()
  const match = email.match(new RegExp(`^([a-z0-9.]+)@${DOMAIN.replace('.', '\\.')}$`))
  if (!match) return null
  const parts = match[1].split('.')
  if (parts.length < 4) return null
  const isAdmin = parts[parts.length - 1] === 'admin'
  return { email, isAdmin, role: isAdmin ? 'admin' : 'student' }
}
