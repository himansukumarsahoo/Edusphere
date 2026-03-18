import React, { useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { generateToken } from '../../../auth/auth';
import Loading from '../../../utils/Loading';
import { toast } from 'react-toastify';
import axios from 'axios';
import { Authocontext } from '../../../globalcontext/GlobalContext';

const Login = () => {

    const [formdata,setFormdata]=useState({
        email:"",
        password:""
    })
    const [invaliddata,setInvaliddata]=useState(false)
    const [allUser,setAllUser]=useState([])
    const [status,setStatus]=useState(true)
    // const [isuser,setIsuser]=useState(false)
    const navigate=useNavigate();
    const {setLoginStatus,setUserLogo}=useContext(Authocontext)

    const fetchUser=async()=>{
        try {
            const {data}=await axios.get("http://localhost:3003/teachers")
            // console.log(data);
            setAllUser(data)
        } catch (error) {
            console.log(error.message);
            toast.error("Server Error! Please try again later.");
        }
    }

    useEffect(()=>{
        fetchUser()
    },[])

    const handleChange=(e)=>{
        const {name,value}=e.target
        setFormdata({...formdata,[name]:value})
        setInvaliddata(false)
    };
    // const storedUser = JSON.parse(localStorage.getItem("user"));

    const handleSubmit=(e)=>{
        e.preventDefault();
        if(!formdata.email || !formdata.password){
            // setInvaliddata(true);
            toast.error("Please fill all the fields")
            return;
        }
        // console.log("Login details:", formdata);
        // console.log(storedUser);

        // if(storedUser)
        //     {
        //         const token=generateToken(storedUser)
        //         if (storedUser.email === formdata.email && storedUser.password === formdata.password) {
        //             localStorage.setItem("jwt_token",JSON.stringify(token))
        //             toast.success("Login Successful!")
        //             setTimeout(()=>navigate("/dashboard"),1000)
        //         } else {
        //             setInvaliddata(true);
        //         }
        //     }else{
        //         toast.error("No user found! Please register first.")
        //         setIsuser(true)
        //         setTimeout(()=>navigate("/signup"),2000)
        //     }
        //     setFormdata({email:"",password:""})

        // ! validating from my created backend
        const current_user= allUser.filter((ele)=>ele.email === formdata.email)
        // console.log(current_user);
        if(current_user.length ===0){
            toast.error("No user found! Please register first.")
            // setIsuser(true)
            setTimeout(()=>navigate("/signup"),1000)
            setFormdata({email:"",password:""})
            return;
        }
        if(current_user[0].password === formdata.password){
            const token=generateToken(current_user[0])
            // console.log(token);
            localStorage.setItem("jwt_token",JSON.stringify(token))
            toast.success("Login Successful!")
            setFormdata({email:"",password:""})
            setTimeout(()=>{
                navigate("/dashboard")
                setLoginStatus(true)
                setUserLogo(current_user[0])},1000)
    
        }
        else{
            setInvaliddata(true);
        }
    }
    useEffect(()=>{
        setTimeout(()=>setStatus(false),1000)
    },[])
   return (
    status?<Loading/>:
    <div className="flex justify-center items-center h-[90.52%]">
        <div className="flex flex-col gap-6 bg-white shadow-3xl rounded-2xl p-8 w-[90%] max-w-sm">
            <h1 className="text-center capitalize font-bold text-3xl text-gray-800">Welcome Back 👋</h1>

            <form action="" onSubmit={handleSubmit} className="flex flex-col gap-4 text-gray-700 text-base">
                <div className="flex flex-col">
                    <label htmlFor="email" className="font-semibold mb-1"> Email Address</label>
                    <input id="email" name='email' type="email" placeholder="Enter your email" className="px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none transition"  onChange={handleChange}/>
                </div>

                <div className="flex flex-col">
                    <label htmlFor="password" className="font-semibold mb-1">Password</label>
                    <input id="password" name='password' type="password" placeholder="Enter your password" className="px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none transition"  onChange={handleChange}/>
                </div>
                {
                    invaliddata?<div className='font-semibold flex flex-col text-red-600 items-center'>
                        ⚠️Invalid Password!
                    </div>:""
                }
                {/* {
                    isuser?<div className='capitalize font-semibold flex flex-col text-green-800 items-center'>
                        ⚠️You are not a user. Please register first!
                    </div>:""
                } */}
                <button type="submit" className="w-full bg-[#2563eb] text-white font-medium py-2 rounded-lg hover:bg-[#1447b4] transition">Login</button>

                <p className="text-center text-sm text-gray-600 mt-2">
                    Don’t have an account?{" "}<Link to={"/signup"} className="text-[#2563eb] font-semibold hover:underline">Sign up</Link>
                </p>
            </form>
        </div>
    </div>

  )
}

export default Login