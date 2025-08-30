import React from "react";
import { Instagram, Facebook, Twitter, Linkedin } from "lucide-react";

function HeroSection() {
  return (
    <div className="h-[520px] hover:scale-105 transition duration-300 w-[950px] rounded-2xl flex mt-10 shadow-xl bg-[#efe0d1] overflow-hidden">
      
      {/* Left Section */}
      <div className="flex flex-col justify-between p-10 w-1/2">
        {/* Text Section */}
        <div>
          <h1 className="text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
            Shalvi's Blogs
          </h1>
          <p className="text-gray-700 text-lg leading-relaxed">
            I'm a dedicated <span className="font-semibold text-amber-700">culture critic</span> 
            and blogger located in <span className="italic">San Francisco, California.</span>
          </p>
        </div>

        {/* Social Links */}
        <div>
          <p className="text-sm font-semibold mb-4 text-gray-800">@reallygreatsite</p>
          <div className="flex gap-5 text-gray-700">
            <a href="#" className="hover:text-amber-600 transition">
              <Instagram size={22} />
            </a>
            <a href="#" className="hover:text-amber-600 transition">
              <Facebook size={22} />
            </a>
            <a href="#" className="hover:text-amber-600 transition">
              <Twitter size={22} />
            </a>
            <a href="#" className="hover:text-amber-600 transition">
              <Linkedin size={22} />
            </a>
          </div>
        </div>
      </div>

      {/* Right Section (image) */}
      <div className="w-1/2 flex items-center justify-center">
        <img
          className="rounded-2xl shadow-md object-cover h-[420px] w-[420px] "
          src="./public/hero.jpg"
          alt="Hero"
        />
      </div>
    </div>
  );
}

export default HeroSection;
