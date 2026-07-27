import React from 'react'
import heroImage from '../assets/Hero.jpg' 

function HeroSection() {
  return (
    <section className="relative h-screen bg-cover bg-center"
    style={{
    backgroundImage: `url(${heroImage})`
    }}>
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative z-10 flex flex-col items-center 
        justify-center h-full text-center text-white">
        <h1 className='text-5xl md:text-6xl font-bold mb-4'>
          Explore The World With Us
        </h1>
        <p className='text-lg max-w-2xl mb-6'>
          Discover amazing places and create unforgettable memories.
        </p>
        <button className='bg-blue-600 px-6 py-3 rounded-full 
        text-white hover:bg-blue-700 transition'>
          Explore Tours
        </button>
      </div>
    </section>
  )
}

export default HeroSection