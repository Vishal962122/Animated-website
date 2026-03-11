import React, { createContext, useState } from 'react'

export  const NavbarContext=createContext()

function Navcontext({children}) {
    const  [navOpen,setNabOpen] =useState(false)
  return (
    <div>
      <NavbarContext value={[navOpen,setNabOpen]}>
      {children}
      </NavbarContext>
    </div>
  )
}

export default Navcontext
