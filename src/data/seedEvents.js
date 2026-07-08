export const CLUBS = [
  'Phoenix Club', 'Student Club 1', 'Student Club 2', 'Student Club 3',
  'Student Club 4', 'Student Club 5', 'Student Club 6', 'Student Club 7',
  'Student Club 8', 'Student Club 9',
]

// Fixed reference "now" so seeded demo data always makes sense relative to it.
export const NOW = new Date('2026-07-07T10:00:00')

function makeEvent(title, desc, club, venue, date, time, duration, capacity, baseCount, deadline) {
  return {
    id: 'ev_' + Math.random().toString(36).slice(2, 9),
    title, desc, club, venue, date, time, duration, capacity, deadline,
    baseCount,
    registeredEmails: [],
    createdBy: null,
  }
}

export const seedEvents = [
  makeEvent('Ignis Hackathon 2026', '24-hour build sprint open to all departments — teams of up to 4, all tech stacks welcome.', 'Phoenix Club', 'Main Auditorium', '2026-07-10', '09:00', 10, 150, 138, '2026-07-08T09:00'),
  makeEvent('Line-Following Bot Workshop', 'Hands-on robotics workshop. Kits provided, no prior experience needed.', 'Student Club 1', 'Robotics Lab', '2026-07-09', '14:00', 3, 40, 40, '2026-07-08T20:00'),
  makeEvent('Open Mic Night', 'Music, poetry, comedy — sign up and take the stage for 5 minutes.', 'Student Club 2', 'Amphitheatre', '2026-07-11', '18:00', 2, 200, 95, '2026-07-10T18:00'),
  makeEvent('Street Photography Walk', 'Golden-hour walk through campus and the old quarter. Bring any camera.', 'Student Club 3', 'Campus Gate', '2026-07-12', '07:00', 3, 30, 12, '2026-07-11T12:00'),
  makeEvent('Competitive Programming Contest', 'Codeforces-style rated contest, individual participation, 2 hours.', 'Student Club 4', 'CS Lab 2', '2026-07-09', '16:00', 2, 60, 55, '2026-07-08T23:00'),
  makeEvent('Fusion Dance Fest Auditions', 'Auditions for the annual fusion dance showcase. All styles welcome.', 'Student Club 5', 'Dance Studio', '2026-07-14', '17:00', 2, 50, 20, '2026-07-13T17:00'),
  makeEvent('Poetry Slam', 'Open-floor poetry slam, 3-minute slots, judged by a 3-person panel.', 'Student Club 6', 'Seminar Hall', '2026-07-13', '19:00', 2, 80, 30, '2026-07-12T19:00'),
  makeEvent('Startup Pitch Bootcamp', 'Pitch decks, a VC panel, and rapid-fire feedback on your idea.', 'Student Club 7', 'Innovation Center', '2026-07-15', '10:00', 4, 45, 44, '2026-07-14T10:00'),
  makeEvent('Campus Clean-Up Drive', 'Community clean-up with breakfast and merch for all volunteers.', 'Student Club 8', 'Central Lawn', '2026-07-11', '08:00', 3, 100, 40, '2026-07-10T20:00'),
  makeEvent('Valorant Campus Championship', '5v5 bracket knockout — top team wins the Esports Cup.', 'Student Club 9', 'Esports Arena', '2026-07-16', '12:00', 5, 64, 64, '2026-07-15T12:00'),
]
