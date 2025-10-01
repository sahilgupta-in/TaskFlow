import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Login from './components/Login'
import Dashbored from './components/Dashbored'
import Home from './components/Home'

function App() {
  const [showLogin, setShowLogin] = useState(false)
  const [auth, setAuth] = useState(false)
  const [showDashboard, setShowDashboard] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      setAuth(true)
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    setAuth(false)
    setShowDashboard(false)
  }

  const onGetStarted = () => {
    setShowDashboard(true)
  }

  return (
    <div>
      <Navbar setShowLogin={setShowLogin} auth={auth} onLogout={handleLogout} onGetStarted={onGetStarted} />
      {showDashboard && auth ? <Dashbored onLogout={handleLogout} /> : <Home setShowLogin={setShowLogin} auth={auth} />}
      {showLogin && <Login setShowLogin={setShowLogin} setAuth={setAuth} />}
    </div>
  )
}

export default App
