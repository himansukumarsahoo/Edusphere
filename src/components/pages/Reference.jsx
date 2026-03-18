import React, { useContext, useEffect } from "react";
import { Authocontext } from "../../globalcontext/GlobalContext";
import axios from "axios";

const Reference = () => {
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
    <div className=" flex flex-col items-center justify-start px-8 py-16">

        <h1 className="text-4xl font-bold text-blue-700 mb-5">Learning <span className="text-[#e0e718]">Resources</span></h1>


        <p className="text-gray-700 text-center max-w-2xl mb-12">
            Explore trusted educational materials, references, and platforms that
            help you expand your learning horizon.
        </p>

        <div className="flex space-x-8">

            <div className="w-72 bg-white shadow-md rounded-lg  p-6 text-center">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">
                Khan Academy
            </h2>
            <p className="text-gray-600 text-sm mb-4">
                Free world-class education for anyone, anywhere.
            </p>
            <a
                href="https://www.khanacademy.org/"
                target="_blank"
                className="text-[#e0e718] font-medium hover:underline"
            >
                Visit Website→
            </a>
            </div>

            {/* Coursera */}
            <div className="w-72 bg-white shadow-md rounded-lg  p-6 text-center">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">
                Coursera
            </h2>
            <p className="text-gray-600 text-sm mb-4">
                Learn from top universities and organizations online.
            </p>
            <a
                href="https://www.coursera.org/"
                target="_blank"
                className="text-[#e0e718] font-medium hover:underline"
            >
                Visit Website→
            </a>
            </div>

            {/* edX */}
            <div className="w-72 bg-white shadow-md rounded-lg p-6 text-center">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">edX</h2>
            <p className="text-gray-600 text-sm mb-4">
                Access high-quality courses from global universities and experts.
            </p>
            <a
                href="https://www.edx.org/"
                target="_blank"
                className="text-[#e0e718] font-medium hover:underline"
            >
                Visit Website→
            </a>
            </div>
        </div>
    </div>
  );
};

export default Reference;