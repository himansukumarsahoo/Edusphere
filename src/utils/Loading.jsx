import React from 'react'
import { ThreeDot } from 'react-loading-indicators'

const Loading = () => {
  return (
    <div className='w-full h-[90%] flex justify-center items-center'>
        <ThreeDot variant='bounce' color="#2563eb" size="small" text="" textColor="" speedPlus="0" easing="ease-in-out" />
    </div>
  )
}
export default Loading