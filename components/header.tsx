"use client"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and brand */}
          <Link href="/" className="flex items-center gap-2">
            <svg
              width="40"
              height="40"
              viewBox="0 0 200 160"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8"
            >
              <defs>
                <style>{`
                  .logo-dark { fill: #2c3e50; }
                  .logo-spine { fill: #5d4e37; }
                  .logo-accent { fill: #c9899f; }
                  .logo-face { fill: #f5deb3; }
                  .logo-brand { fill: #268BCC; }
                  .logo-outline { stroke: #2c3e50; stroke-width: 2.5; fill: none; }
                `}</style>
              </defs>
              <ellipse cx="72" cy="100" rx="52" ry="45" className="logo-spine" />
              <ellipse cx="72" cy="100" rx="52" ry="45" className="logo-outline" />
              <ellipse cx="140" cy="95" rx="45" ry="48" className="logo-face" />
              <ellipse cx="140" cy="95" rx="45" ry="48" className="logo-outline" />
              <circle cx="150" cy="85" r="3" fill="#000" />
            </svg>
            <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#268BCC] to-[#E60005]">
              FromScroobles
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            <Link
              href="#portfolio"
              className="px-4 py-2 text-gray-700 font-medium hover:text-[#268BCC] hover:bg-blue-50 rounded-lg transition-all duration-200"
            >
              Portfolio
            </Link>
            <Link
              href="#team"
              className="px-4 py-2 text-gray-700 font-medium hover:text-[#268BCC] hover:bg-blue-50 rounded-lg transition-all duration-200"
            >
              Team
            </Link>
            <Link
              href="#event"
              className="px-4 py-2 text-gray-700 font-medium hover:text-[#268BCC] hover:bg-blue-50 rounded-lg transition-all duration-200"
            >
              Event
            </Link>
            <Link
              href="https://tallinn.scroobl.es"
              target="_blank"
              className="ml-4 px-6 py-2 bg-gradient-to-r from-[#268BCC] to-blue-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-200"
            >
              Learn More
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 space-y-2 border-t border-gray-100">
            <Link
              href="#portfolio"
              className="block px-4 py-2 text-gray-700 font-medium hover:text-[#268BCC] hover:bg-blue-50 rounded-lg transition"
            >
              Portfolio
            </Link>
            <Link
              href="#team"
              className="block px-4 py-2 text-gray-700 font-medium hover:text-[#268BCC] hover:bg-blue-50 rounded-lg transition"
            >
              Team
            </Link>
            <Link
              href="#event"
              className="block px-4 py-2 text-gray-700 font-medium hover:text-[#268BCC] hover:bg-blue-50 rounded-lg transition"
            >
              Event
            </Link>
            <Link
              href="https://tallinn.scroobl.es"
              target="_blank"
              className="block px-4 py-2 bg-gradient-to-r from-[#268BCC] to-blue-600 text-white font-semibold rounded-lg text-center"
            >
              Learn More
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
