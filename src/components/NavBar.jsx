import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const NavBar = () => {

    const navigate = useNavigate();
  return (
    <>
        <div className='w-full flex items-center justify-between font-semibold'>
            <div className='flex items-center gap-2'>
                <img src={assets.arrow_left} onClick={() => navigate(-1)} alt="" className='bg-black w-8 p-2 cursor-pointer rounded' />
                <img src={assets.arrow_right} onClick={() => navigate(+1)} alt="" className='bg-black w-8 p-2 cursor-pointer rounded' />
            </div>

            <div className='flex items-center gap-4'>
                <p className='bg-white text-black text-[15px] rounded-2xl py-1.5 px-4 mb:block cursor-pointer hidden md:block'>Explore Premium</p>
                <p className='bg-black text-white text-[15px] rounded-2xl py-1.5 px-4 cursor-pointer'>Install App</p>
                <p className='bg-purple-500 text-black text-[16px] w-7 h-7 rounded-full flex items-center justify-center py-1.5 px-4 mb:block cursor-pointer'>O</p>
            </div>

        </div>
        <div className='flex items-center gap-2 mt-4 font-semibold'>
            <p className='bg-white py-1 px-4 rounded-2xl text-black cursor-pointer'>All</p>
            <p className='bg-black py-1 px-4 rounded-2xl text-white cursor-pointer'>Music</p>
            <p className='bg-black py-1 px-4 rounded-2xl text-white cursor-pointer'>Podcast</p>
        </div>

    </>
  )
}

export default NavBar