import React from 'react'
import coca from '../assets/coca.svg'
import cocaWhite from '../assets/coca-white.svg'
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaYoutube } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="bg-black text-white mt-12">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between">
          <img src={cocaWhite} alt="Coca-Cola" className="w-36" />

          <button className="hidden md:inline-flex items-center gap-2 px-4 py-2 border rounded-full border-white/30">
            <span className="text-sm">United States | English</span>
          </button>
        </div>

        <hr className="border-t border-white/20 my-8" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <h4 className="font-bold mb-4">ABOUT US</h4>
            <ul className="space-y-3 text-sm text-white/90">
              <li>Media Center</li>
              <li>The Coca-Cola Foundation</li>
              <li>Investors</li>
              <li>Policies and Practices</li>
              <li>Careers</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">NEED HELP?</h4>
            <ul className="space-y-3 text-sm text-white/90">
              <li>FAQ</li>
              <li>Contact Us</li>
              <li>International</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">LEGAL & PRIVACY</h4>
            <ul className="space-y-3 text-sm text-white/90">
              <li>Privacy Policy</li>
              <li>Cookies Policy</li>
              <li>Cookies Settings</li>
              <li>Notice at Collection</li>
              <li>Do Not Sell or Share My Personal Information</li>
              <li>Terms of Service</li>
            </ul>
          </div>
        </div>

        <div className="flex items-center justify-end gap-4 mt-8">
          <a className="p-2 rounded-full border border-white/20 hover:bg-white/10"><FaFacebookF /></a>
          <a className="p-2 rounded-full border border-white/20 hover:bg-white/10"><FaLinkedinIn /></a>
          <a className="p-2 rounded-full border border-white/20 hover:bg-white/10"><FaInstagram /></a>
          <a className="p-2 rounded-full border border-white/20 hover:bg-white/10"><FaYoutube /></a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
