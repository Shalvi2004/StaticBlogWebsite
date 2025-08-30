import React from 'react'

const Navbar = () => {
  return (
    <div className="w-full flex justify-center bg-transparent py-6 text-xl font-bold gap-20">
      <a href="#home">Home</a>
      <a href="#portfolio">Portfolio</a>
      <a href="#bio">Bio</a>
      <a href="#blog">Blog</a>
    </div>
  )
}

export default Navbar
