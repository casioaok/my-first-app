import React from 'react'
import ReactLogo from "../assets/react.svg"

const NavBar = () => {
  return (
    
    <header>
      <div className='flex mr-auto gap-x-2 font-semibold text-2xl'>
        <img src={ReactLogo} alt="" />
    React:Todo List
      </div>
    </header>
    
  )
}

export default NavBar