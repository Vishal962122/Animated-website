import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/all'
import React, { useRef } from 'react'

function Agence() {

  const imageArray = [
    "/k72photo/Carl_480x640.jpg",
    "/k72photo/ChantalG_480x640.jpg",
    "/k72photo/CAMILLE_480X640_2.jpg",
    "/k72photo/joel_480X640_3.jpg",
    "/k72photo/MEGGIE_480X640_2.jpg",
    "/k72photo/MEL_480X640.jpg",
    "/k72photo/Michele_480X640.jpg",
    "/k72photo/Olivier_480x640.jpg",
  ] 
  gsap.registerPlugin(ScrollTrigger)
  const imageDivRef=useRef(null)
  const imageRef = useRef(null)
  
  useGSAP(function(){
    gsap.to(imageDivRef.current,{
     scrollTrigger:{
      trigger:imageDivRef.current,
      markers:true,
      start:'top 28%',
      end:'top -70%',
      scrub:true,
      pin:true,
      pinspacing:true,
      pinReparent:true,
      pinType:'transform',
      anticipatePin:1,
      invalidateOnRefresh:true,
      onUpdate:(self)=>{
        let imageIndex;
        if(self.progress < 1){
        imageIndex=Math.floor(self.progress * imageArray.length)
        }else{
          imageIndex = imageArray.length-1;
        }
        imageRef.current.src = imageArray[imageIndex] 
      }
     }
    })
  })
  return (
<div>
<div className='section1 py-1 bg-white'>
  <div ref={imageDivRef} className='absolute overflow-hidden h-[20vw] w-[15vw] top-76 left-[30vw] rounded-3xl'>
    <img ref={imageRef} className='h-full w-full object-cover' src={imageArray[0]}></img>
  </div>
<div className='relative font-[font1]'>
    <div className='mt-[55vh]'>
      <h1 className='text-[20vw] uppercase leading-[18vw]'> Soixan7e<br/>Douze</h1>
    </div>
    <div className='pl-[40%] '>
      <p className='text-5xl '>&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;&nbsp;&nbsp;&nbsp; Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes.</p>
    </div>
    </div>
</div>
<div className='section2 h-screen'>

</div>
</div>
  )
}

export default Agence
