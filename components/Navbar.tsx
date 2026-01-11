"use client"

import { useState } from "react"
import { motion } from "framer-motion"

export default function Navbar() {
  return (
    <header className="fixed top-0 w-full bg-white border-b z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <span className="text-lg font-semibold">Jai Krishan</span>

        <nav className="hidden md:flex space-x-8 text-gray-700">
          <a href="#about" className="hover:text-blue-800">About</a>
          <a href="#experience" className="hover:text-blue-800">Experience</a>
          <a href="#skills" className="hover:text-blue-800">Expertise</a>
          <a href="#contact" className="hover:text-blue-800">Contact</a>
        </nav>
      </div>
    </header>
  )
}
