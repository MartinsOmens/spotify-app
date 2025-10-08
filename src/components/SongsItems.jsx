import React from 'react'

const SongsItems = ({ id, name, image, file, desc, duration}) => {
  return (
    <div className='min-w-[180px] p-2 px-3 rounded hover:bg-[#ffffff26]'>
        <img src={image} alt="" className='rounded'/>
        <p className='font-bold mt-2 mb-1'>{name}</p>
         <p className='text-slate-200 mt-2 mb-1'>{desc}</p>

    </div>
  )
}

export default SongsItems