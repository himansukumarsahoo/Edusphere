import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Loading from '../../../utils/Loading';
import { toast } from 'react-toastify';
import axios from 'axios';

const Signup = () => {
    const [status,setStatus]=useState(true)
    const [formData, setFormData] = useState({
    teachername: "",
    email: "",
    password: "",
    age: "",
    subject: ""
    });
    const [isresister,setIsresister]=useState(false)
    const [error,seterror]=useState(false)
    const navigate = useNavigate();

    useEffect(()=>{
        setTimeout(()=>setStatus(false),1000)
    },[])

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        seterror(false)
    };

    const handleSubmit = async(e) => {
        e.preventDefault();
        if(!formData.teachername || !formData.email || !formData.password || !formData.age || !formData.subject){
            seterror(true)
            return;
        }
        
        // console.log("Signup Data:", formData);
        //! storing data in local storage
        // localStorage.setItem("user", JSON.stringify(formData));

        //!storing data in my created backend
        
        try {
            const result = await axios.post("http://localhost:3003/teachers",formData)
            console.log(result);
            setFormData({teachername: "",email: "",password: "",age: "",subject: ""})
            toast.success("Registration Successful!");
            setIsresister(true)
            setTimeout(()=>navigate("/login"),2000)
         } catch (error) {
            console.log(error.message);
            toast.error("Server Error! Please try again later.");
         }

    };
    return (
        status?<Loading/>:
        <div className="flex justify-center items-center h-[90.52%]">
        <div className="flex flex-col gap-6 bg-white shadow-3xl shadow-slate-800 rounded-2xl p-8 w-[90%] max-w-sm">
            <h1 className="text-center capitalize font-bold text-3xl text-gray-800">Create Account</h1>
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-gray-700 text-base">

                <div className="flex flex-col">
                    <label htmlFor="username" className="font-semibold mb-1">Teacher Name</label>
                    <input id="username" name="teachername" type="text" placeholder="Enter your name" className="px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-400 outline-none transition" onChange={handleChange}/>
                </div>

                <div className="flex flex-col">
                    <label htmlFor="email" className="font-semibold mb-1">Email Address</label>
                    <input id="email" name="email" type="email" placeholder="Enter your email" className="px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-400 outline-none transition"  onChange={handleChange}/>
                </div>

                <div className="flex flex-col">
                    <label htmlFor="password" className="font-semibold mb-1">Password</label>
                    <input id="password" name="password" type="password" placeholder="Enter your password" className="px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-400 outline-none transition"  onChange={handleChange}/>
                </div>

                <div className="flex flex-col">
                    <label htmlFor="age" className="font-semibold mb-1">Age</label>
                    <input id="age" name="age" type="number" placeholder="Enter your age" className="px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-400 outline-none transition"  onChange={handleChange}/>
                </div>

                <div className="flex flex-col">
                    <label htmlFor="subject" className="font-semibold mb-1">Subject</label>
                    <input id="subject" name="subject" type="text" placeholder="Enter Subject" className="px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-400 outline-none transition" onChange={handleChange}/>
                </div>

                {
                    isresister?<div className='font-semibold flex flex-col text-green-600 items-center'>
                        <p>⚠️Redirect to login in 2s </p>
                    </div>:""
                }

                {
                    error?<div className='font-semibold flex flex-col text-red-500 items-center capitalize'>
                        <p>⚠️Please fill all the details</p>
                    </div>:""
                }

                <button type="submit" className="w-full bg-[#2563eb] text-white font-medium py-2 rounded-lg hover:bg-[#133d99] transition">
                    Register
                </button>

                <p className="text-center text-sm text-gray-600 mt-2">
                    Already have an account?{" "}<Link to="/login" className="text-[#2563eb] font-semibold hover:underline">Login</Link>
                </p>
            </form>
        </div>
    </div>
    )
}

export default Signup