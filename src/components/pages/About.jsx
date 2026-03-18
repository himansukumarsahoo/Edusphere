import axios from "axios";
import React, { useContext, useEffect } from "react";
import { Authocontext } from "../../globalcontext/GlobalContext";

const About = () => {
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
    <div className="flex flex-col items-center justify-start px-8 py-16">
        <h1 className="text-4xl font-bold text-blue-700 mb-5">About <span className="text-[#e0e718]">EduSphere</span></h1>

        <p className="text-gray-600 text-center max-w-3xl mb-16">
            EduSphere is a modern learning platform built to empower students and
            educators. Our goal is to make education accessible, engaging, and
            effective for everyone. We believe that learning should be a journey of
            curiosity, creativity, and growth.
        </p>

        <div className="flex gap-x-12">

            <div className="w-72 bg-white shadow-md rounded-lg border-t-4 border-blue-700 p-6 text-center">
                <h2 className="text-lg font-semibold text-blue-700 mb-2">Our Mission</h2>
                <p className="text-gray-600 text-sm">
                    To provide learners with resources and guidance that inspire
                    lifelong learning.
                </p>
            </div>

            <div className="w-72 bg-white shadow-md rounded-lg border-t-4 border-yellow-400 p-6 text-center">
                <h2 className="text-lg font-semibold text-blue-700 mb-2">
                    Our Vision
                </h2>
                <p className="text-gray-600 text-sm">
                    To bridge the gap between technology and education, creating
                    impactful learning experiences.
                </p>
            </div>

            {/* Values Card */}
            <div className="w-72 bg-white shadow-md rounded-lg border-t-4 border-blue-700 p-6 text-center">
                <h2 className="text-lg font-semibold text-blue-700 mb-2">
                    Our Values
                </h2>
                <p className="text-gray-600 text-sm">
                    Innovation, inclusivity, and integrity in every learning opportunity
                    we create.
                </p>
            </div>
        </div>
    </div>
    );
};

export default About;