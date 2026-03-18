import React from 'react'
import Navlist from './Navlist'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='w-full h-[68px] bg-[#f5f7fa] flex items-center justify-between'>
      <Link to={"/"}>
        <div className='flex items-center ps-9'>
            <img src="https://cdn-icons-png.flaticon.com/512/906/906175.png " alt="" className='h-[40px] w-[40px]'/>
            <span className='font-bold text-blue-600 text-xl ps-3'>EduSphere</span>
        </div>
      </Link>
        <Navlist/>
    </div>
  )
}

export default Navbar