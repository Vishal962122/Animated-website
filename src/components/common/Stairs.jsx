import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useLocation } from 'react-router-dom'


const Stairs = (props) => {

const stairparent = useRef(null)
const location = useLocation() 
const pageRef=useRef(null)
useGSAP(function(){
  const tl =gsap.timeline()
  tl.to(stairparent.current,{
    display:'block',
    delay:-2,
  
  })
  tl.from(".stair",{
    height:0,
    // duration:2,
    stagger:{
      amount:-0.25
    }
})
tl.to('.stair',{
y:'100%',
stagger:{
  amount:-0.25
}
})
tl.to(stairparent.current,{
display:'none'
})
tl.to(".stair",{
y:'0%',
})
gsap.from(pageRef.current,{
    opacity:0,
    delay:1.3,
    scale:1.2,
})

},[location])
console.log("******",props.children)
  return (
    <div>
        <div ref={stairparent} className='h-screen w-full fixed z-20 top-0'>
        <div className='h-full w-full flex fixed'>
        <div className='stair h-full w-1/5 bg-black'></div>
        <div className='stair h-full w-1/5 bg-black'></div>
        <div className='stair h-full w-1/5 bg-black'></div>
        <div className='stair h-full w-1/5 bg-black'></div>
        <div className='stair h-full w-1/5 bg-black'></div>
        </div>
      </div>
      <div ref={pageRef}>
      {props.children}
      </div>
    </div>
  )
}

export default Stairs
