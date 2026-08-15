import React from 'react'
import {Routes, Route } from 'react-router-dom'
import SignUp from '../pages/SignUp'
import Home from '../pages/Home'
import Login from '../pages/Login'
import Dashboard from '../components/Dashboard'
import PublicRoute from './PublicRoute'
import ProtectedRoute from './ProtectedRoute'

const AppRoutes = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home/>}/>
        {/* public routes */}
        <Route element={<PublicRoute/>}>
              <Route path='/signup' element={<SignUp/>}/>
              <Route path='/login' element={<Login/>}/>
        </Route>
        
        {/* proctected routes */}
        <Route element={<ProtectedRoute/>}>
              <Route path='/dashboard' element={<Dashboard/>}/>
        </Route>
      </Routes>
    </div>
  )
}

export default AppRoutes;
