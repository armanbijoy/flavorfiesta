import React from 'react'
import logoImg from '../assets/logo.jpg'
const Header = () => {
  return (
     <header id='main-header' alt='A Resturent'>
        
        <div id='title'>
        <img src={logoImg}/>
        <h1>Flavor Fiesta</h1>
        </div>

        <nav>
            <button>Cart (0)</button>
        </nav>
     </header>
  )
}

export default Header