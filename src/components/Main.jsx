import React from 'react'
import Navbar from './Navbar'
import HeroSection from './HeroSection'
import Blog from './Blog'
import ContactMe from './ContactMe'


const Main = () => {
  return (
    <div className="w-full min-h-screen flex flex-col items-center bg-[#d7bca4]">
      <Navbar />
      <HeroSection />
      <Blog/>
      <ContactMe/>
    </div>
  )
}

export default Main
