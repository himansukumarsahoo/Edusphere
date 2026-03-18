import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Authocontext } from '../../globalcontext/GlobalContext'
import { toast } from 'react-toastify'

const Profile = () => {
  const [currentUser,setCurrentUser]=useState(null)
  const {current_id}=useParams()
  const {setLoginStatus}= useContext(Authocontext)
  const navigate = useNavigate()
  // console.log(current_id);

  const fetchUser= async()=>{
    const {data}= await axios.get(`http://localhost:3003/teachers/${current_id}`)
    setCurrentUser(data)
  }
  useEffect(()=>{
    fetchUser()
  },[])

  const handleDelete=async()=>{
    try {
      const {data}=await axios.delete(`http://localhost:3003/teachers/${current_id}`)
      localStorage.removeItem("jwt_token")
      setLoginStatus(false)
      navigate("/")

    } catch (error) {
      toast.error("unable to delete. please try leter")
    }
  }
  const firstLetter = currentUser?.teachername?.slice(0,1)
  return (
    <div className='h-full w-[99%]  flex items-center justify-center'>
        <div className='h-96 w-80 bg-[#e0e8f5] rounded-3xl flex flex-col justify-evenly items-center shadow-xl'>
          <div className="w-32 h-32 rounded-full border-4 bg-[#2563eb] text-white border-white shadow-md flex items-center justify-center text-[68px] font-semibold capitalize">{firstLetter}</div>
          <div className='flex flex-col gap-3 items-center text-xl capitalize font-semibold'>
            <p>age : {currentUser?.age}</p>
            <p>Subject : {currentUser?.subject}</p>
          </div>
          <div className=' flex gap-6'>
            <Link to={`/dashboard/updatedata/${currentUser?.teachername}`} state={currentUser}><button className='px-6 py-2 bg-[#cad619] text-slate-900 font-semibold capitalize rounded-2xl shadow-lg shadow-yellow-300'>edit profile</button></Link>
            <button onClick={handleDelete} className='px-4 py-2 bg-red-800 text-white font-semibold capitalize rounded-2xl shadow-lg shadow-red-400'>delete profile</button>
          </div>

        </div>
    </div>
  )
}

export default Profile