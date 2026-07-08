import React, { useState } from 'react'
import { useApp } from './context/AppContext.jsx'
import Landing from './components/Landing.jsx'
import AuthPage from './components/AuthPage.jsx'
import TopBar from './components/TopBar.jsx'
import Sidebar from './components/Sidebar.jsx'
import FeedView from './components/FeedView.jsx'
import MyEventsView from './components/MyEventsView.jsx'
import ManageView from './components/ManageView.jsx'
import EventDetailModal from './components/EventDetailModal.jsx'
import ClashModal from './components/ClashModal.jsx'
import Toast from './components/Toast.jsx'
import { startDate, endDate } from './utils/eventHelpers.js'

export default function App() {
  const { currentUser, events, registerForEvent, myRegisteredEvents, logout } = useApp()
  const [page, setPage] = useState('landing') // landing | auth
  const [tab, setTab] = useState('feed')
  const [clubFilter, setClubFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [openEvent, setOpenEvent] = useState(null)
  const [clash, setClash] = useState(null) // { eventId, text }

  if (!currentUser) {
    return page === 'auth'
      ? <AuthPage onBack={() => setPage('landing')} onSignedIn={() => setTab('feed')} />
      : <Landing onEnter={() => setPage('auth')} />
  }

  function attemptRegister(eventId) {
    const e = events.find(x => x.id === eventId)
    if (!e) return
    const mine = myRegisteredEvents()
    const overlap = mine.find(x => startDate(x) < endDate(e) && startDate(e) < endDate(x))
    if (overlap) {
      setClash({
        eventId,
        text: `"${e.title}" overlaps with "${overlap.title}" on ${startDate(overlap).toLocaleDateString('en-US',{month:'short',day:'numeric'})} at ${startDate(overlap).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})}. You can still register, but you won't be able to attend both.`,
      })
      return
    }
    registerForEvent(eventId)
    setOpenEvent(null)
  }

  return (
    <div className="min-h-screen bg-void">
      <TopBar tab={tab} setTab={setTab} search={search} setSearch={setSearch} onLogout={logout} />
      <div className="flex max-w-[1300px] mx-auto">
        <Sidebar clubFilter={clubFilter} setClubFilter={setClubFilter} hidden={tab === 'manage'} />
        <div className="flex-1 p-6.5 p-6 px-7 px-6">
          {tab === 'feed' && (
            <FeedView clubFilter={clubFilter} search={search} onOpenEvent={setOpenEvent} />
          )}
          {tab === 'my-events' && currentUser.role === 'student' && (
            <MyEventsView onOpenEvent={setOpenEvent} />
          )}
          {tab === 'my-events' && currentUser.role === 'admin' && (
            <ManageView tabMode="postings" />
          )}
          {tab === 'manage' && currentUser.role === 'admin' && (
            <ManageView tabMode="manage" />
          )}
        </div>
      </div>

      {openEvent && (
        <EventDetailModal
          event={events.find(x => x.id === openEvent.id) || openEvent}
          onClose={() => setOpenEvent(null)}
          onRegisterAttempt={attemptRegister}
        />
      )}

      {clash && (
        <ClashModal
          text={clash.text}
          onCancel={() => setClash(null)}
          onConfirm={() => { registerForEvent(clash.eventId); setClash(null); setOpenEvent(null) }}
        />
      )}

      <Toast />
    </div>
  )
}
