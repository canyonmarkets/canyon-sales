'use client'
import { useState } from 'react'
import SplashScreen from './components/SplashScreen'
import Dashboard from './components/Dashboard'

export default function Page() {
  const [done, setDone] = useState(false)
  return (
    <>
      {/* No access code (removed Dec 22 2026): the Dashboard mounts and
          fetches under the splash. */}
      <Dashboard />
      {!done && <SplashScreen onDone={() => setDone(true)} />}
    </>
  )
}
