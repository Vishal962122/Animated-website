import React from 'react'
import Video from './Video'

function HomeHeroText() {
  return (
    <div className='font-[font2] pt-5 text-center'>
        <div className='text-[9.5vw]  justify-center flex items-center  leading-[8vw]'>L'ÉTINCELLE  </div>
        <div className='text-[9.5vw]  justify-center flex items-center  leading-[8vw]'> QUI<div className='autoPlay loop mutedh-[8vw] w-[16vw] -mt-3 rounded-full overflow-hidden'><Video/></div>GÉNÈRE</div>
        <div className='text-[9.5vw]  justify-center flex items-center  leading-[8vw]'>LA CRÉATIVITÉ</div>
    </div>
  )
}

export default HomeHeroText
