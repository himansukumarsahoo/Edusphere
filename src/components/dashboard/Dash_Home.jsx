import React, { useContext } from "react";
import { Authocontext } from "../../globalcontext/GlobalContext";
import { Link } from "react-router-dom";

const Dash_Home = () => {
  const { userLogo } = useContext(Authocontext);

  return (
    <div className="w-full h-full p-8 overflow-y-auto">
      {/* Welcome Section */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          👋 Welcome Back,{" "}
          <span className="text-indigo-700">{userLogo?.teachername || "Admin"}!</span>
        </h1>
        <p className="text-gray-600 text-lg">
          You are logged in as an <span className="font-semibold">Administrator</span>.
          Your main role is to manage student records, courses, and performance reports.
        </p>
      </div>

      

      {/* Feature Cards */}
      <div className="grid grid-cols-3 gap-6">
        <Link to={"/dashboard/add student"}>
          <div className="bg-indigo-100 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-lg font-semibold text-indigo-800 mb-2">➕ Add Student</h3>
            <p className="text-gray-700 text-sm">
              Register a new student into the system with their academic and personal details.
            </p>
          </div>
        </Link>

        <Link to={"/dashboard/all student"}>
          <div className="bg-indigo-100 p-6 rounded-xl shadow hover:shadow-lg transition cursor-pointer">
            <h3 className="text-lg font-semibold text-indigo-800 mb-2">👥 Manage Students</h3>
            <p className="text-gray-700 text-sm">
              View all registered students, update their data, or remove inactive accounts.
            </p>
          </div>
        </Link>

        <div className="bg-indigo-100 p-6 rounded-xl shadow hover:shadow-lg transition cursor-pointer">
          <h3 className="text-lg font-semibold text-indigo-800 mb-2">⚙️ Settings</h3>
          <p className="text-gray-700 text-sm">
            Update your admin profile, change password, or configure dashboard preferences.
          </p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-16 bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
        <h2 className="text-2xl font-semibold text-indigo-700 mb-3">
          📅 Daily Reminder
        </h2>
        <p className="text-gray-700 mb-2">
          ✔ Ensure all new students are verified and their data is up to date.  
        </p>
        <p className="text-gray-700 mb-2">
          ✔ Review recent registrations and course enrollments.  
        </p>
        <p className="text-gray-700 mb-2">
          ✔ Communicate with teachers regarding student progress.
        </p>
        <p className="text-gray-700 font-medium mt-4">
          Stay organized and keep the system running smoothly 💼
        </p>
      </div>
    </div>
  );
};

export default Dash_Home;
