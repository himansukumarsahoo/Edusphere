import React, { useContext, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { Authocontext } from '../../globalcontext/GlobalContext'
import axios from 'axios'

const Home = () => {
    const {setUserLogo} =useContext(Authocontext)
    const token = JSON.parse(localStorage.getItem("jwt_token"))
    // console.log(token);
    const id= token?.split(".")[2]
    // console.log(id);

    const fetchCurrentUser=async () => {
        try {
            const {data}=await axios.get(`http://localhost:3003/teachers/${id}`)
            setUserLogo(data)
        } catch (error) {
        }
    }
    
    useEffect(()=>{
        fetchCurrentUser()
    },[])
    const loginCheck = () => {
        const token=JSON.parse(localStorage.getItem("jwt_token"))
        if(!token){
            toast.warning("Please login to continue")
        }
    }

    return (
        <div className='w-full h-[90%] flex items-center justify-evenly '>
            <div className='w-1/2 h-[90%] flex flex-col justify-center gap-6 ps-12'>
                <h1 className='text-5xl font-bold text-[#2563eb]'>Welcome to <span className='text-[#e0e718]'>EduSphere</span></h1>
                <p className='text-lg font-medium text-slate-600'>Empowering learners through knowledge, curiocity, and innovation. Explore, Learn, and Grow with our digital learning platform.</p>
                <Link to={"/dashboard"}><button onClick={loginCheck} className='inline w-32 bg-[#2563eb] px-5 py-3 font-semibold text-white rounded-3xl'>Get Started</button></Link>
            </div>
            <div className='w-1/2 h-[90%] flex justify-center items-center'>
                <img src="https://cdn.dribbble.com/users/1162077/screenshots/3848914/programmer.gif" alt="" className='h-[65%] w-[68%] '/>
            </div>

        </div>
    )
}

export default Home