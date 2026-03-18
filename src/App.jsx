import React from 'react'
import "./index.css"
import { RouterProvider } from 'react-router-dom'
import  paths  from './routing/routing'
import GlobalContext from './globalcontext/GlobalContext'
const App = () => {
  return (
    <GlobalContext>
      <RouterProvider router={paths}/>
    </GlobalContext>
  )
}

export default App