import { assets } from "../assets/assets"

const Sidebar = () => {
  return (

    <div className="w-[25%] h-full p-2 flex-col gap-2 text-white hidden lg:flex">
        <div className="bg-[#121212] h-[15%] rounded flex flex-col justify-around">
          <div className="flex items-center gap-2 pl-8 cursor-pointer">
              <img src={assets.home_icon} alt="" className="w-6"/>
              <p className="font-bold">Home</p>
          </div>
            <div className="flex items-center gap-2 pl-8 cursor-pointer">
              <img src={assets.search_icon} alt="" className="w-6"/>
              <p className="font-bold">Search</p>
          </div>  
        </div>

        <div className="bg-[#121212] h-[85%] rounded">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
                <img src={assets.stack_icon} alt="" className="w-8"/>
                <p>Your Library</p>
              </div>
            <div className="flex items-center gap-3">
                <img src={assets.arrow_icon} alt="" className="w-5"/>
                <img src={assets.plus_icon} alt="" className="w-5"/>
            </div>
          </div>

         <div className="bg-[#242424] font-semibold rounded p-4 m-2 flex flex-col items-start justify-start gap-1 pl-4">
            <h2>Create your first playlist</h2>
            <p className="font-light">It is easy it will help you</p>
            <button className="bg-white px-4 py-1.5 text-black text-[15px] rounded-full mt-4">Create playlist</button>
        </div>

         <div className="bg-[#242424] font-semibold rounded p-4 m-2 flex flex-col items-start justify-start gap-2 pl-4">
            <h2>Let's find some podcast to follow</h2>
            <p className="font-light">We will keep you updated on new episodes</p>
            <button className="bg-white px-4 py-1.5 text-black text-[15px] rounded-full mt-4">Browse podcast</button>
        </div>

        </div>

    </div>
  )
}

export default Sidebar