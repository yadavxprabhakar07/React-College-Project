import React from 'react'
import "./Navbar.css"
import logo from '../../assets/Clg_pic/logo.png'
const Navbar = () => {
  return (
    <div>
      <nav className='container' >
          <img src={logo} alt="" className='logo'/>
          <ul>Home</ul>
          <ul>Program</ul>
          <ul>About us</ul>
          <ul>Campus</ul>
          <ul>Testimonial</ul>
          <ul><button className='btn'>Contact us</button></ul>
      </nav>
    </div>
  )
}

export default Navbar
