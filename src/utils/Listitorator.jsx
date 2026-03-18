import React from 'react'
import { Link } from 'react-router-dom'

const Listitorator = ({list}) => {
    return (

        <>
            {
                list.map((ele, index) => {
                    return <li key={index + 1} className='hover:cursor-pointer hover:text-[#e0e718] font-bold'><Link to={`/${ele}`}>{ele}</Link></li>
                })
            }
        </>

    )
}

export default Listitorator