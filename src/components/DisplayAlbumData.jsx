import React from 'react'
import NavBar from './NavBar'
import { useParams } from 'react-router-dom'
import { albumsData, assets, songsData } from '../assets/assets';

const DisplayAlbumData = () => {
    const {id} = useParams();
    const albumDetail = albumsData[id];
    
  return (
    <>
        <NavBar/>
        <div className='mt-10 flex flex-col gap-8 md:flex-row md:items-start'>
          <img src={albumDetail.image} alt="" className='w-48 rounded'/>
          <div className='flex flex-col'>
            <p>Playlist</p>
             <p className='text-5xl font-bold mb-3 md:text-7xl'>{albumDetail.name}</p>
             <h4>{albumDetail.desc}</h4>
             <p className='mt-1'>
              <img src={assets.spotify_logo} alt="" className='inline-block w-8'/>
              <b>Spotify</b>
              . 1,235,300 Likes
              . <b>50 Songs,</b> about <b>2 hr 30 min</b>
             </p>
          </div>
        </div>

      
          <div className='grid grid-cols-3 sm:grid-cols-4 mt-10 mb-4 pl-2 font-semibold text-[#a7a7a7]'>
            <p><b className='mr-4'>#</b> Title</p>
            <p>Album</p>
            <p className='hidden sm:block'>Date Added</p>
            <img src={assets.clock_icon} alt="" className='w-4 m-auto' />
          </div>

          <hr />

          {songsData.map((items, index) => (
              <div key={index} className='grid grid-cols-3 sm:grid-cols-4 gap-2 p-2 items-center text-[#a7a7a7] hover:bg-[#ffffff26]'>
                <p className='text-white'>
                  <b className='mr-4 text-[#a7a7a7]'>{index + 1}</b>
                  <img src={items.image} alt="" className='w-10 inline mr-5 rounded'/>
                  {items.name}
                </p>

                <p className='text-[15px] '>{albumDetail.name}</p>
                <p className='text-[15px] hidden sm:block'>5 days ago</p>
                <p className='text-[15px]  text-center'>{items.duration}</p>
              </div>
          ))}

    </>
  )
}

export default DisplayAlbumData