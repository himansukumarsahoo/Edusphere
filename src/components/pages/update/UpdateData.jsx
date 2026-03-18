import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import Loading from '../../../utils/Loading';
import { toast } from 'react-toastify';
import { Authocontext } from '../../../globalcontext/GlobalContext';

const UpdateData = () => {
        const [status,setStatus]=useState(true)
        const {u_name}=useParams()
        const {setUserLogo} =useContext(Authocontext)
        const [formData, setFormData] = useState({
        teachername: "",
        email: "",
        password: "",
        age: "",
        subject: ""
        });
        const {state}= useLocation()
        // console.log(state);
        const [isresister,setIsresister]=useState(false)
        const navigate = useNavigate();
    
        useEffect(()=>{
            setFormData(state)
            setUserLogo(state)
            setTimeout(()=>setStatus(false),1000)
        },[])
    
        const handleChange = (e) => {
            const { name, value } = e.target;
            setFormData({ ...formData, [name]: value });
        };
        const handleSubmit = async(e) => {
        e.preventDefault();
        if(!formData.teachername || !formData.email || !formData.password || !formData.age || !formData.subject){
            return;
        }

        
        try {
            const result = await axios.put(`http://localhost:3003/teachers/${state.id}`,formData)
            // console.log(result);
            setFormData({teachername: "",email: "",password: "",age: "",subject: ""})
            toast.success("Update Successful!");
            setIsresister(true)
            setTimeout(()=>navigate(`/dashboard/profile/${state.id}`),2000)
         } catch (error) {
            console.log(error.message);
            toast.error("Server Error! Please try again later.");
         }

    };
      return (
        status?<Loading/>:
        <div className="h-full w-[99%] flex justify-center items-center">
        <div className=" flex flex-col gap-6 bg-[#e0e8f5] shadow-3xl shadow-slate-800 rounded-2xl p-4 w-[90%] max-w-sm">
            <h1 className="text-center capitalize font-bold text-3xl text-gray-800">Update Account</h1>
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-gray-700 text-base">

                <div className="flex flex-col">
                    <label htmlFor="username" className="font-semibold mb-1">Teacher Name</label>
                    <input id="username" name="teachername" value={formData?.teachername} type="text" placeholder="Enter your name" className="px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-400 outline-none transition" onChange={handleChange}/>
                </div>

                <div className="flex flex-col">
                    <label htmlFor="email" className="font-semibold mb-1">Email Address</label>
                    <input id="email" name="email" type="email" value={formData?.email} placeholder="Enter your email" className="px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-400 outline-none transition"  onChange={handleChange}/>
                </div>

                <div className="flex flex-col">
                    <label htmlFor="password" className="font-semibold mb-1">Password</label>
                    <input id="password" value={formData?.password} name="password" type="password" placeholder="Enter your password" className="px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-400 outline-none transition"  onChange={handleChange}/>
                </div>

                <div className="flex flex-col">
                    <label htmlFor="age" className="font-semibold mb-1">Age</label>
                    <input id="age" name="age" type="number" value={formData?.age} placeholder="Enter your age" className="px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-400 outline-none transition"  onChange={handleChange}/>
                </div>

                <div className="flex flex-col">
                    <label htmlFor="subject" className="font-semibold mb-1">Subject</label>
                    <input id="subject" name="subject" value={formData?.subject} type="text" placeholder="Enter Subject" className="px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-400 outline-none transition" onChange={handleChange}/>
                </div>

                {
                    isresister?<div className='font-semibold flex flex-col text-green-600 items-center'>
                        <p>⚠️Redirect to Profile in 2s </p>
                    </div>:""
                }


                <button type="submit" className="w-full bg-[#2563eb] text-white font-medium py-2 rounded-lg hover:bg-[#133d99] transition">
                    Update
                </button>
                
            </form>
        </div>
    </div>
    )
}

export default UpdateData