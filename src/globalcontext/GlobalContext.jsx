import React, { createContext, useEffect, useState } from 'react'

export const Authocontext = createContext();
const GlobalContext = ({children}) => {
    const [loginStatus,setLoginStatus]=useState(false)
    const [userLogo,setUserLogo]=useState(null)

    const token = JSON.parse(localStorage.getItem("jwt_token"))

    useEffect(()=>{
        if(!token){
            setLoginStatus(false)
        }
        else{
            setLoginStatus(true)
        }
    },[])
  return (
    <Authocontext.Provider value={{loginStatus,setLoginStatus,userLogo,setUserLogo}}>{children}</Authocontext.Provider>
  )
}

export default GlobalContext