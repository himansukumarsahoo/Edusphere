import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const AddStudent = () => {
  const [student,setStudent]=useState({
    fullname: "",
    dob: "",
    gender: "",
    mobile: "",
    email: "",
    aadhar: "",
    mark10: "",
    mark12: "",
    gradmark: "",
    address: ""
  })
  const navigate=useNavigate();

  const handleChange = (e)=>{
    const { name, value } = e.target
    setStudent({ ...student, [name]: value })
  }

  const handleSubmit = async(e)=>{
    e.preventDefault();
    // console.log(student);

    try {
      const result =await axios.post("http://localhost:3003/students",student)
      console.log(result);
      setStudent({
          fullname: "",
          dob: "",
          gender: "",
          mobile: "",
          email: "",
          aadhar: "",
          mark10: "",
          mark12: "",
          gradmark: "",
          address: ""
        })
        toast.success("Student Registration Successful!")
        setTimeout(()=>{
          navigate("/dashboard")
        },1000)

    } catch (error) {
          console.log(error.message);
          toast.error("Server Error! Please try again later.");
    }

    
  }


  return (
    <div className="h-full w-full flex justify-center items-start pt-3" >
      <div className="w-[90%] bg-[#e0e8f5] shadow-md rounded-xl p-4">
        
        <h1 className="text-center capitalize font-bold text-2xl text-gray-800 mb-6">Student Registration</h1>

        <form className="flex flex-col gap-5 text-gray-700 text-sm" onSubmit={handleSubmit}>
          <div className="flex gap-6">
            <div className="flex flex-col w-1/3">
              <label htmlFor="fullname" className="font-semibold mb-1">Full Name</label>
              <input id="fullname" type="text" name="fullname" value={student.fullname} placeholder="Enter full name" className="px-3 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none" onChange={handleChange}/>
            </div>

            <div className="flex flex-col w-1/3">
              <label htmlFor="dob" className="font-semibold mb-1">Date of Birth</label>
              <input id="dob" type="date" name="dob" value={student.dob} className="px-3 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none" onChange={handleChange}/>
            </div>

            <div className="flex flex-col w-1/3">
              <label htmlFor="gender" className="font-semibold mb-1">Gender</label>
              <select id="gender" value={student.gender} name="gender" className="px-3 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none" onChange={handleChange}>
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="flex flex-col w-1/3">
              <label htmlFor="mobile" className="font-semibold mb-1">Mobile No</label>
              <input id="mobile" value={student.mobile} name="mobile" type="number" placeholder="1234567890" className="px-3 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none" onChange={handleChange}/>
            </div>
            <div className="flex flex-col w-1/3">
              <label htmlFor="email" className="font-semibold mb-1">Email</label>
              <input id="email" type="email" name="email" value={student.email} placeholder="Enter email" className="px-3 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none" onChange={handleChange}/>
            </div>
            <div className="flex flex-col w-1/3">
              <label htmlFor="aadhar" className="font-semibold mb-1">Aadhar No</label>
              <input id="aadhar" type="number" name="aadhar" value={student.aadhar} placeholder="Enter Aadhar number" className="px-3 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none" onChange={handleChange}/>
            </div>
          </div>

          {/* Academic Details Title */}
          <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-400 pb-1 mt-2">Academic Details</h2>
          <div className="flex gap-6 mt-2">
            <div className="flex flex-col w-1/3">
              <label htmlFor="mark10" className="font-semibold mb-1">10th Mark (%)</label>
              <input id="mark10" type="number" name="mark10" value={student.mark10} placeholder="Enter 10th %" className="px-3 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none" onChange={handleChange}/>
            </div>

            <div className="flex flex-col w-1/3">
              <label htmlFor="mark12" className="font-semibold mb-1">12th Mark (%)</label>
              <input id="mark12"name="mark12" value={student.mark12} type="number" placeholder="Enter 12th %" className="px-3 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none" onChange={handleChange}/>
            </div>

            <div className="flex flex-col w-1/3">
              <label htmlFor="gradmark" className="font-semibold mb-1">Graduation Mark (%)</label>
              <input id="gradmark" name="gradmark" value={student.gradmark} type="number" placeholder="Enter graduation %" className="px-3 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none" onChange={handleChange}/>
            </div>
          </div>

          <div className="flex flex-col mt-3">
            <label htmlFor="address" className="font-semibold mb-1">Address</label>
            <textarea id="address" name="address" value={student.address} rows="3" placeholder="Enter address" className="px-3 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none resize-none" onChange={handleChange}></textarea>
          </div>

          <div className="flex justify-center mt-4">
            <button type="submit" className="w-[30%] bg-[#2563eb] text-white font-medium py-2 rounded-lg hover:bg-[#133d99] transition">Submit</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStudent;
