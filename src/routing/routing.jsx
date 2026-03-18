import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Root from '../components/layout/Root'
import Home from '../components/pages/Home'
import About from '../components/pages/About'
import Contact from '../components/pages/Contact'
import Reference from '../components/pages/Reference'
import Dashboard from '../components/dashboard/Dashboard'
import Dash_Home from '../components/dashboard/Dash_Home'
import Profile from '../components/dashboard/Profile'
import AddStudent from '../components/dashboard/AddStudent'
import AllStudent from '../components/dashboard/AllStudent'
import Settings from '../components/dashboard/Settings'
import Login from '../components/pages/login/Login'
import Signup from '../components/pages/signup/Signup'
import ProtectedRoute from '../privaterouting/ProtectedRoute'
import Loading from '../utils/Loading'
import UpdateData from '../components/pages/update/UpdateData'

const paths=createBrowserRouter([
    {
        path:"/",
        element:<Root/>,
        children:[
            {
                path:"/",
                element:<Home/>
            },
            {
                path:"/home",
                element:<Home/>
            },
            {
                path:"/about",
                element:<About/>
            },
            {
                path:"/contact",
                element:<Contact/>
            },
            {
                path:"/Reference",
                element:<Reference/>
            },
            {
                path:"/login",
                element:<Login/>
            },
            {
                path:"/signup",
                element:<Signup/>
            },
            {
                path:"loading",
                element:<Loading/>
            },
            {
                path:"/dashboard",
                element:<ProtectedRoute>
                    <Dashboard/>
                </ProtectedRoute>,
                children:[
                    {
                        path:"/dashboard",
                        element:<Dash_Home/>
                    },
                    {
                        path:"/dashboard/profile/:current_id",
                        element:<Profile/>
                    },
                    {
                        path:"/dashboard/updatedata/:user",
                        element:<UpdateData/>
                    },
                    {
                        path:"/dashboard/add student",
                        element:<AddStudent/>
                    },
                    {
                        path:"/dashboard/all student",
                        element:<AllStudent/>
                    },
                    {
                        path:"/dashboard/settings",
                        element:<Settings/>
                    }
                ]
            }
            

        ]
    }
])

const routing = () => {

}

export default paths