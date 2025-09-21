import React from 'react'
import {Routes, Route} from "react-router-dom"
import Home from './home'
import About from './about'
import Contact from './contact'
import Event from './event'
import Result from './result'
import AdminLogin from './admin-login'
import AdminDashboard from './admin-dashboard'


function App() {

  return (
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/events' element={<Event />} />
        <Route path='/result' element={<Result />} />
        <Route path='/admin-login' element={<AdminLogin />} />
        <Route path='/admin-dashboard' element={<AdminDashboard />} />
      </Routes>
   )
}

export default App;
