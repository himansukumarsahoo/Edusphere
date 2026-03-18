import React from 'react'
import Navbar from '../navbar/Navbar'
import { Outlet } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'

const Root = () => {
  return (
    <div className='w-[100%] h-screen bg-[#e0e8f5]'>
        <Navbar/>
        <Outlet/>
        <ToastContainer autoClose={1000} position='top-center'/>
    </div>
  )
}

export default Root