import React, { useContext, useEffect } from "react";
import { Authocontext } from "../../globalcontext/GlobalContext";
import axios from "axios";

const Contact = () => {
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
  return (
    <div className=" flex flex-col items-center justify-start px-8 py-6">

        <h1 className="text-4xl font-bold text-blue-700 mb-5">Get in <span className="text-[#e0e718]">Touch</span></h1>

        <p className="text-gray-700 text-center max-w-xl mb-10">
            Have questions or feedback? We’d love to hear from you!
            Fill out the form below and our team will get back to you shortly.
        </p>

        <form className="bg-white shadow-md rounded-xl w-[400px] p-6 flex flex-col space-y-4 border border-gray-100">
            
            <div className="flex flex-col text-left">
                <label className="text-gray-700 font-medium mb-1">Name</label>
                <input
                    type="text"
                    placeholder="Enter your name"
                    className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
            </div>

            <div className="flex flex-col text-left">
                <label className="text-gray-700 font-medium mb-1">Email</label>
                <input
                    type="email"
                    placeholder="Enter your email"
                    className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
            </div>

            <div className="flex flex-col text-left">
                <label className="text-gray-700 font-medium mb-1">Message</label>
                <textarea
                    rows="4"
                    placeholder="Write your message"
                    className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
                ></textarea>
            </div>

            <button
            type="submit"
            className="w-36 bg-blue-600 hover:bg-blue-800 text-white m-auto font-medium py-2 rounded-3xl transition duration-200"
            >
            Send Message
            </button>
        </form>
    </div>
  );
};

export default Contact;