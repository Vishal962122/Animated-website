import React, { useContext, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import {NavbarContext} from '../../context/Navcontext'
import gsap from 'gsap'


function fullScreenNav() {
  const fulNavLinkRef=useRef(null)
  const fullScreenRef=useRef(null)

  const [navOpen,setNabOpen]=useContext(NavbarContext)
  console.log("######",navOpen)

  

  useGSAP(function(){
    const tl =gsap.timeline()
    tl.from(".stairing",{
      height:0,
      delay:1,
      // duration:2,
      stagger:{
        amount: -0.25
      }
  })
  tl.from(fulNavLinkRef.current,{
    opacity:0,
  })
  tl.from('.link',{
    opacity:0,
    rotateX:90,
    stagger:{
      amount: 0.2
    }
  })
  tl.pause()
  if(navOpen){
    fullScreenRef.current.style.display ='block'
    tl.play
  }else{
    fullScreenRef.current.style.display ='none'

    tl.reverse()
  }
},[navOpen])
  return (
    <div ref={fullScreenRef} id='fullscreennav' className=' h-screen  text-white  z-50  w-full overflow-hidden  absolute '>
      <div className=' h-screen w-full fixed'>
      <div className='h-full w-full flex'>
        <div className='stair h-full w-1/5 bg-red-900'></div>
        <div className='stair h-full w-1/5 bg-red-900'></div>
        <div className='stair h-full w-1/5 bg-red-900'></div>
        <div className='stair h-full w-1/5 bg-red-900'></div>
        <div className='stair h-full w-1/5 bg-red-900'></div>
        </div>
      
      </div>
      <div ref={fulNavLinkRef} className='relative'>
      <div className=" flex items-start justify-between p-5 w-full ">
      <div className='  p-4'>
        <div className=' w-40'>
        <svg className='w-full h-full fill-current text-white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 103 44">
                      <path fillRule="evenodd" d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"></path>
                    </svg>
        </div>
        </div>
        <div className=' relative h-32 w-32 cursor-pointer'>
        <div className=" absolute h-44 w-2 bg-white -rotate-45 origin-top"></div>
        <div className=" absolute h-44 right-0 w-2 bg-white rotate-45 origin-top "></div>
        </div>
      </div>
      
            <div className='py-20'>
            <div className=' link origin-top relative  border-y-1 border-white'>
                <h1 className='font-[font-2] text-[8vw] uppercase text-center leading-[0.8] pt-10 '>Project</h1>
                <div className=' moveLink absolute flex top-0 text-black bg-[#d3fd50] text-center'>
                    <div className='moveX flex items-center'>
                    <h2 className='whitespace-nowrap font-[font-2] text-[8vw] uppercase  leading-[0.8]'>Puor Tout voir</h2>
                    <img className='h-36 rounded-full shrink-0 object-cover' src='https://k72.ca/uploads/blog/blogImg/ier.com-16107673482102220.gif'/>
                    <h2 className='whitespace-nowrap font-[font-2] text-[8vw] uppercase text-center leading-[0.8]'>Puor Tout voir</h2>
                    <img className='h-36 rounded-full shrink-0 object-cover' src='https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b'/>
                    </div>
                </div>
                </div>
                <div className=' link origin-top  relative  border-y-1 border-white'>
                <h1 className='font-[font-2] text-[8vw] uppercase text-center leading-[0.8] pt-10 '>Project</h1>
                <div className=' moveLink absolute flex top-0 text-black bg-[#d3fd50] text-center'>
                    <div className='moveX flex items-center'>
                    <h2 className='whitespace-nowrap font-[font-2] text-[8vw] uppercase  leading-[0.8]'>Puor Tout voir</h2>
                    <img className='h-36 rounded-full shrink-0 object-cover' src='https://k72.ca/uploads/blog/blogImg/ier.com-16107673482102220.gif'/>
                    <h2 className='whitespace-nowrap font-[font-2] text-[8vw] uppercase text-center leading-[0.8]'>Puor Tout voir</h2>
                    <img className='h-36 rounded-full shrink-0 object-cover' src='https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b'/>
                    </div>
                </div>
                </div>
                <div className=' link origin-top relative  border-y-1 border-white'>
                <h1 className='font-[font-2] text-[8vw] uppercase text-center leading-[0.8] pt-10 '>Project</h1>
                <div className=' moveLink absolute flex top-0 text-black bg-[#d3fd50] text-center'>
                    <div className='moveX flex items-center'>
                    <h2 className='whitespace-nowrap font-[font-2] text-[8vw] uppercase  leading-[0.8]'>Puor Tout voir</h2>
                    <img className='h-36 rounded-full shrink-0 object-cover' src='https://k72.ca/uploads/blog/blogImg/ier.com-16107673482102220.gif'/>
                    <h2 className='whitespace-nowrap font-[font-2] text-[8vw] uppercase text-center leading-[0.8]'>Puor Tout voir</h2>
                    <img className='h-36 rounded-full shrink-0 object-cover' src='https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b'/>
                    </div>
                </div>
                </div>
              
                </div>
                </div>
                </div>
  )
}

export default fullScreenNav
