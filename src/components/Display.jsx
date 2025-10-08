import { Route, Routes, useLocation } from "react-router-dom"
import DisplayHome from "./DisplayHome"
import DisplayAlbumData from "./DisplayAlbumData"
import { useRef } from "react"

function Display() {

    const displayRef = useRef();
    const location = useLocation();
    const isAlbum = location.pathname.includes("album");
    const albumId = isAlbum ? location.pathname.slice(-1) : "";
    console.log(albumId);
    
    


    return(
        <div className="w-[100%] m-2 px-6 pt-6 rounded text-white bg-[#121212] overflow-auto lg:w-[75%] lg:ml-0">
           <Routes>
            <Route path="/" element = {<DisplayHome/>} />
            <Route path="/album/:id" element = {<DisplayAlbumData/>} />
           </Routes>
        </div>
    )
}

export default Display