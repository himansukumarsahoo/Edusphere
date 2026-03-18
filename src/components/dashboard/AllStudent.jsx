import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

const AllStudent = () => {

  const [student,setStudent]=useState({})

  const fetchStudent =async()=>{
    try {
      const {data} = await axios.get("http://localhost:3003/students")
      setStudent(data.filter((t) => t.id !== "1"))
    } catch (error) {
      console.log(error.message);
      toast.error("Server Error! Please try again later.");
    }

  }

  const deleteStudent = async(id)=>{
    try {
      await axios.delete(`http://localhost:3003/students/${id}`)
      toast.info("Student data deleted")
      fetchStudent()
    } catch (error) {
      
    }
  }

  useEffect(()=>{
    fetchStudent()
  },[])

  return (
    <div className="p-8 h-full rounded-xl">
      <h1 className="text-3xl font-bold text-center mb-6 text-indigo-700">
        👩‍🎓 All Registered Students
      </h1>

      <div className="overflow-x-auto bg-[#e0e8f5] shadow-lg rounded-xl p-4">
        <table className="w-full border-collapse ">
          <thead>
            <tr className="bg-indigo-600 text-white text-left">
              <th className="p-3">SL No</th>
              <th className="p-3">Name</th>
              <th className="p-3">Gender</th>
              <th className="p-3">Email</th>
              <th className="p-3">Contact No</th>
              <th className="p-3">Aadhar</th>
              <th className="p-3">Address</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {student.length > 0 ? (
              student.map((stu, index) => (
                <tr
                  key={stu.id}
                  className={`border-b hover:bg-indigo-50 ${
                    index % 2 === 0 ? "bg-gray-50" : "bg-white"
                  }`}
                >
                  <td className="p-3">{index+1}</td>
                  <td className="p-3 capitalize">{stu.fullname}</td>
                  <td className="p-3 capitalize">{stu.gender}</td>
                  <td className="p-3">{stu.email}</td>
                  <td className="p-3">{stu.mobile}</td>
                  <td className="p-3">{stu.aadhar}</td>
                  <td className="p-3">{stu.address}</td>
                  <td className="p-3 flex justify-center">
                    <button className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 mr-2">
                      Update
                    </button>
                    <button
                      onClick={()=>{deleteStudent(stu.id)}}
                      className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="text-center p-5 text-gray-700">
                  No student's Record found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllStudent;
