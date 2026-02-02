import React from 'react'
import './Hero.css'
import Arrow from '../../assets/Clg_pic/dark-arrow.png'
const Hero = () => {
  return (
    <div className='hero container'>
      <div className='hero-text'>
        <h1>We Ensure better education for a better world</h1>
        <p>Our college is a center of 
            academic excellence committed to quality education, 
            innovation, and holistic student development. We provide a supportive learning environment that prepares 
            students for successful careers and responsible citizenship.</p>
            <button className='btn'>Explore More <img src={Arrow} alt="" /></button>
      </div>
    </div>
  )
}

export default Hero
