import React, { useContext, useEffect, useState } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import Loading from '../../utils/Loading'
import { deleteToken } from './logout'
import { Authocontext } from '../../globalcontext/GlobalContext'
import axios from 'axios'

const Dashboard = () => {
    const [status,setStatus]=useState(true)
    const navigate = useNavigate()
    const {setLoginStatus,setUserLogo} =useContext(Authocontext)

    const token = JSON.parse(localStorage.getItem("jwt_token"))
    // console.log(token);
    const id= token.split(".")[2]
    // console.log(id);

    const fetchCurrentUser=async () => {
        const {data}=await axios.get(`http://localhost:3003/teachers/${id}`)
        setUserLogo(data)
    }
    
    useEffect(()=>{
        setTimeout(()=>setStatus(false),700)
        fetchCurrentUser()
    },[])
  return (
    status?<Loading/>:
    <div className='w-full h-[90.52vh] flex'>
            <div className='w-[17%] h-full '>
                <div className='w-[95%] h-[99.6%] mt-1 bg-blue-900 rounded-xl flex flex-col shadow-xl shadow-slate-400'>
                    <div className='ps-6 pt-8 mb-9'>
                        <h1 className='text-[#e0e718] text-2xl font-semibold'><Link to={"/dashboard"}>EduSphere</Link></h1>
                        <p className='capitalize text-white text-xs'>student dashboard</p>
                    </div>
                    <ul className='ps-3 mb-[100%]'>
                        <Link to={`/dashboard/add student`}><li className='inline-block px-3 py-2 text-white w-[90%] hover:cursor-pointer hover:bg-[#b3c002] hover:text-slate-900 hover:font-semibold mb-4 rounded-xl capitalize'>add student</li></Link>
                        <Link to={`/dashboard/all student`}><li className='inline-block px-3 py-2 text-white w-[90%] hover:cursor-pointer hover:bg-[#b3c002] hover:text-slate-900 hover:font-semibold mb-4 rounded-xl capitalize'>all student</li></Link>
                        <Link to={`/dashboard/settings`}><li className='inline-block px-3 py-2 text-white w-[90%] hover:cursor-pointer hover:bg-[#b3c002] hover:text-slate-900 hover:font-semibold mb-4 rounded-xl capitalize'>settings</li></Link>
                        <Link to={`/dashboard/profile/${id}`}><li className='inline-block px-3 py-2 text-white w-[90%] hover:cursor-pointer hover:bg-[#b3c002] hover:text-slate-900 hover:font-semibold mb-4 rounded-xl capitalize'>profile</li></Link>
                    </ul>
                    <button onClick={()=>deleteToken(navigate,setLoginStatus,setUserLogo)} className='capitalize inline bg-[#b3c002]  py-2 w-[90%] text-slate-900 font-bold rounded-xl hover:cursor-pointer hover:bg-[#ccd81e] hover:font-extrabold mx-auto'>
                        log out
                    </button>

                </div>
            </div>
            <div className='w-[83%] h-full flex justify-center items-start pt-4'>
                <div className='w-[97%] h-[97%] mt-1 bg-white rounded-xl  shadow-2xl shadow-slate-400'>
                    <Outlet/>
                </div>
            </div>
    </div>
  )
}

export default Dashboard