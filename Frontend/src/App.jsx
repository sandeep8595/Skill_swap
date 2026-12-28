import React from 'react'
import Home from './pages/Home'
import {BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Register from './pages/Register'
import Login from './pages/Login'
import Explore from './pages/Explore'
import MySwaps from './pages/MySwap'
import SessionChat from './pages/SessionChat'
import Profile from './pages/Profile'
import ProtectedRoute from './component/ProtectedRoute'
import Navbar from './component/Navbar'
import AboutPage from './pages/AboutPage'
import NotFound from './pages/NotFound'
import MeetSetup from './pages/MeetSetup'
import HelpCenter from './pages/HelpCenter'

const App = () => {
  return <>

  <div className='bg-slate-950' >

    <Router>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/register' element={<Register/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/explore' element={<Explore/>} />
        <Route path='/myswap' element={<ProtectedRoute> <MySwaps/> </ProtectedRoute>} />
        <Route path='/chat/:swapId' element={<SessionChat/>} />
        <Route path='/profile' element={<ProtectedRoute> <Profile/> </ProtectedRoute>} />
        <Route path='/about' element={<AboutPage/>} />
        <Route path='/setup' element={<MeetSetup/>} />
        <Route path='/help-center' element={<HelpCenter/>} />
        <Route path='*' element={<NotFound/>} />
        
      </Routes>
    </Router>

  </div>
  
  
  </>
}

export default App