import React, { useContext } from 'react'
import Listitorator from '../../utils/Listitorator'
import { Link } from 'react-router-dom'
import { Authocontext } from '../../globalcontext/GlobalContext'

const Navlist = () => {
    const {loginStatus,userLogo} = useContext(Authocontext)
    
    const nav_items =["home","about","contact","reference"]
  return (
    <div className='h-full w-[40%] flex'>
        <ul className='w-[70%] h-full flex items-center justify-evenly text-base font-semiboldbold  text-gray-700 capitalize'>
                <Listitorator list={nav_items}/>
        </ul>

        <div className='w-[30%] h-full justify-center flex items-center '>
            
            {
              loginStatus?<div className='h-12 w-12 bg-[#2563eb] text-white font-bold flex items-center justify-center rounded-full border border-slate-100 uppercase'>{userLogo?.teachername?.slice(0,1)}</div>:
                <Link to={"/login"}>
                    <button className='px-5 py-2 border bg-[#2563eb] rounded-xl text-amber-50 text-sm  capitalize hover:cursor-pointer hover:bg-[#1443a8] hover:font-bold'>
                        login
                    </button>
                </Link>
            }
            
        </div>
    </div>
  )
}

export default Navlist