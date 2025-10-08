import React from 'react'

import NavBar from './NavBar'
import { albumsData, songsData } from '../assets/assets'
import AlbumItems from './AlbumItems'
import SongsItems from './SongsItems'

const DisplayHome = () => {
  return (
    <>
        <NavBar/>
        <div className=' mb-4'>
            <h1 className='my-5 font-bold text-2xl'>Featured Chats</h1>
             <div className='flex overflow-auto'>
                {albumsData.map((items, index) =>(<AlbumItems key = {index} name = {items.name} desc = {items.desc} image = {items.image} id = {items.id}/>))}
            </div>
        
        </div>

        <div className=' mb-4'>
            <h1 className='my-5 font-bold text-2xl'>Today's biggest hits</h1>
            <div className='flex overflow-x-auto'>
                {songsData.map((songs, index) => (<SongsItems key= {index} image = {songs.image} name = {songs.name} desc = {songs.desc}/>))}
            </div>
        </div>
    </>
  )
}

export default DisplayHome