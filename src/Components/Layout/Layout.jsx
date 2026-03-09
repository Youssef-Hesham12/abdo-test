import React from 'react'
import { Outlet } from 'react-router-dom'
import NavBar from '../NavBar/NavBar'
import Footer from '../Footer/Footer'


export default function Layout() {
  return (
    <>
      <NavBar />
    
      <div className='container w-[80%] mx-auto p-4 min-h-screen'>
        <Outlet />
      </div>
      
      <Footer />
    </>
  )
}
