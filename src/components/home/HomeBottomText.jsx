import React from 'react'
import {Link} from 'react-router-dom'


function HomeBottomText() {
//    const navigate=Navigator();
  return (
    <div className='font-[font2] flex items-center justify-center gap-2' >
    <div className='border-3 hover:border-[#D2FD50] hover:text-[#D2FD50] h-44 flex items-center px-14 border-white rounded-full uppercase'> 
    <Link className='text-[6vw]  px-10 pt-1' to="/project">Projects</Link>
    </div>
    <div className='border-3 hover:border-[#D2FD50] hover:text-[#D2FD50] h-44 flex items-center px-14 border-white rounded-full uppercase'> 
    <Link className='text-[6vw]' to= "/agence">Agence</Link>

    </div>
    

    </div>
  )
}

export default HomeBottomText
