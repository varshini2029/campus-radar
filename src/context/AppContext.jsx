import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react'
import {
  signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut as fbSignOut,
} from 'firebase/auth'
import {
  collection, doc, setDoc, getDoc, getDocs, addDoc, updateDoc, deleteDoc,
  onSnapshot, query, where, orderBy, arrayUnion, serverTimestamp, writeBatch,
} from 'firebase/firestore'
import { auth, db, firebaseReady } from '../firebase.js'
import { parseEmail } from '../utils/auth.js'
import { seedEvents, NOW } from '../data/seedEvents.js'

const AppContext = createContext(null)
export const useApp = () => useContext(AppContext)

// ---- local demo-mode "database" (kept in memory, resets on refresh) ----
const localUsersDB = {}
function localPushNotification(email, text) {
  if (!localUsersDB[email]) localUsersDB[email] = { notifications: [] }
  localUsersDB[email].notifications = localUsersDB[email].notifications || []
  localUsersDB[email].notifications.unshift({ id: 'n_' + Math.random().toString(36).slice(2, 9), text, time: NOW, read: false })
}

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [events, setEvents] = useState(() => seedEvents.map(e => ({ ...e, registeredEmails: [] })))
  const [notifications, setNotifications] = useState([])
  const [toast, setToast] = useState('')
  const notifUnsubRef = useRef(null)
  const eventsUnsubRef = useRef(null)
  const toastTimer = useRef(null)

  const showToast = useCallback((msg) => {
    setToast(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2800)
  }, [])

  // ---------- live events subscription (Firebase mode) ----------
  useEffect(() => {
    if (!firebaseReady) return
    const eventsCol = collection(db, 'events')
    ;(async () => {
      const snap = await getDocs(eventsCol)
      if (snap.empty) {
        const batch = writeBatch(db)
        seedEvents.forEach(e => {
          const ref = doc(eventsCol, e.id)
          batch.set(ref, { ...e, registeredEmails: [] })
        })
        await batch.commit()
      }
    })()
    eventsUnsubRef.current = onSnapshot(eventsCol, (snap) => {
      setEvents(snap.docs.map(d => ({ id: d.id, ...d.data() })))
    })
    return () => eventsUnsubRef.current && eventsUnsubRef.current()
  }, [])

  // ---------- notifications subscription (per logged-in user) ----------
  useEffect(() => {
    if (!currentUser) { setNotifications([]); return }
    if (firebaseReady) {
      const q = query(collection(db, 'notifications'), where('recipient', '==', currentUser.email), orderBy('time', 'desc'))
      notifUnsubRef.current = onSnapshot(q, (snap) => {
        setNotifications(snap.docs.map(d => ({ id: d.id, ...d.data(), time: d.data().time?.toDate?.() || NOW })))
      })
      return () => notifUnsubRef.current && notifUnsubRef.current()
    } else {
      setNotifications((localUsersDB[currentUser.email]?.notifications) || [])
    }
  }, [currentUser])

  async function pushNotification(email, text) {
    if (firebaseReady) {
      await addDoc(collection(db, 'notifications'), { recipient: email, text, time: serverTimestamp(), read: false })
    } else {
      localPushNotification(email, text)
      if (currentUser && currentUser.email === email) {
        setNotifications([...(localUsersDB[email].notifications)])
      }
    }
  }

  // ---------- auth ----------
  async function signIn(name, emailRaw, password) {
    const parsed = parseEmail(emailRaw)
    if (!parsed) throw new Error('Use your college email, format: name.initial.year.dept@rajalakshmi.edu.in')
    if (!name.trim()) throw new Error('Enter your full name.')
    if (!password || password.length < 4) throw new Error('Password must be at least 4 characters.')

    const { email, role } = parsed

    if (firebaseReady) {
      let cred
      try {
        cred = await signInWithEmailAndPassword(auth, email, password)
      } catch (err) {
        if (err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential') {
          cred = await createUserWithEmailAndPassword(auth, email, password)
          await setDoc(doc(db, 'users', email), { name, email, role, createdAt: serverTimestamp() })
        } else {
          throw err
        }
      }
      const userDoc = await getDoc(doc(db, 'users', email))
      const profile = userDoc.exists() ? userDoc.data() : { name, email, role }
      setCurrentUser({ name: profile.name, email, role: profile.role })
      return
    }

    // local demo mode
    if (!localUsersDB[email]) {
      localUsersDB[email] = { name, email, role, notifications: [
        { id: 'n_welcome', text: 'Welcome to CampusRadar. 10 clubs are broadcasting live events this week.', time: NOW, read: false },
      ] }
    }
    setCurrentUser({ name: localUsersDB[email].name, email, role: localUsersDB[email].role })
  }

  async function logout() {
    if (firebaseReady) { try { await fbSignOut(auth) } catch (_) {} }
    setCurrentUser(null)
  }

  // ---------- registration + clash detection ----------
  function myRegisteredEvents() {
    if (!currentUser) return []
    return events.filter(e => e.registeredEmails?.includes(currentUser.email))
  }

  async function registerForEvent(eventId) {
    const e = events.find(x => x.id === eventId)
    if (!e || !currentUser) return
    if (firebaseReady) {
      await updateDoc(doc(db, 'events', eventId), { registeredEmails: arrayUnion(currentUser.email) })
    } else {
      e.registeredEmails = [...(e.registeredEmails || []), currentUser.email]
      setEvents([...events])
    }
    const start = new Date(`${e.date}T${e.time}`)
    await pushNotification(currentUser.email, `You're registered for "${e.title}" — ${start.toLocaleDateString('en-US',{month:'short',day:'numeric'})} at ${start.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})}, ${e.venue}.`)
    showToast(`✓ Registered for ${e.title}`)
  }

  // ---------- admin: create / edit / delete ----------
  async function saveEvent(data, editingId) {
    if (firebaseReady) {
      if (editingId) {
        await updateDoc(doc(db, 'events', editingId), data)
      } else {
        await addDoc(collection(db, 'events'), { ...data, baseCount: 0, registeredEmails: [], createdBy: currentUser.email })
      }
    } else {
      if (editingId) {
        const e = events.find(x => x.id === editingId)
        Object.assign(e, data)
        setEvents([...events])
      } else {
        const newEvent = { id: 'ev_' + Math.random().toString(36).slice(2, 9), ...data, baseCount: 0, registeredEmails: [], createdBy: currentUser.email }
        setEvents([...events, newEvent])
      }
    }
    showToast(editingId ? `✓ "${data.title}" updated` : `✓ "${data.title}" is live on the feed`)
  }

  async function deleteEvent(eventId) {
    const e = events.find(x => x.id === eventId)
    if (!e) return
    await Promise.all((e.registeredEmails || []).map(email =>
      pushNotification(email, `"${e.title}" was cancelled by ${e.club}. Sorry for the short notice.`)
    ))
    if (firebaseReady) {
      await deleteDoc(doc(db, 'events', eventId))
    } else {
      setEvents(events.filter(x => x.id !== eventId))
    }
    showToast('Event cancelled')
  }

  async function sendReminder(eventId) {
    const e = events.find(x => x.id === eventId)
    if (!e) return
    await Promise.all((e.registeredEmails || []).map(email => {
      const start = new Date(`${e.date}T${e.time}`)
      return pushNotification(email, `Reminder: "${e.title}" is on ${start.toLocaleDateString('en-US',{month:'short',day:'numeric'})} at ${start.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})}, ${e.venue}.`)
    }))
    showToast(`Reminder sent to ${(e.registeredEmails || []).length + (e.baseCount||0)} students`)
  }

  async function markNotificationsRead() {
    if (!currentUser) return
    if (firebaseReady) {
      await Promise.all(notifications.filter(n => !n.read).map(n => updateDoc(doc(db, 'notifications', n.id), { read: true })))
    } else {
      if (localUsersDB[currentUser.email]) {
        localUsersDB[currentUser.email].notifications.forEach(n => n.read = true)
        setNotifications([...localUsersDB[currentUser.email].notifications])
      }
    }
  }

  const value = {
    firebaseReady, currentUser, events, notifications, toast, showToast,
    signIn, logout, registerForEvent, myRegisteredEvents,
    saveEvent, deleteEvent, sendReminder, markNotificationsRead,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
