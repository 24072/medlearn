import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { authStore } from '../store/authStore'

const Navbar = () => {
  const { token, user, logout } = authStore()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed w-full top-0 z-50 glass bg-white/70 backdrop-blur-md border-b border-medical-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl gradient-medical flex items-center justify-center text-white font-bold text-lg">
              🏥
            </div>
            <span className="font-poppins font-bold text-xl hidden md:inline text-medical-primary">
              MedLearn
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 items-center">
            {!token ? (
              <>
                <Link to="/" className="text-medical-textPrimary hover:text-medical-primary transition">
                  Home
                </Link>
                <Link to="/login" className="px-6 py-2 rounded-xl bg-medical-primary text-white hover:shadow-medical transition">
                  Login
                </Link>
                <Link to="/signup" className="px-6 py-2 rounded-xl border-2 border-medical-primary text-medical-primary hover:bg-medical-primary/10 transition">
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                <Link to="/courses" className="text-medical-textPrimary hover:text-medical-primary transition">
                  Courses
                </Link>
                <Link to="/ai-chatbot" className="text-medical-textPrimary hover:text-medical-primary transition">
                  AI Helper
                </Link>
                <Link to="/profile" className="flex items-center gap-2">
                  {user?.profileImage && (
                    <img src={user.profileImage} alt="Profile" className="w-8 h-8 rounded-full" />
                  )}
                  <span className="text-medical-textPrimary">{user?.name}</span>
                </Link>
                <button
                  onClick={logout}
                  className="px-6 py-2 rounded-xl bg-red-100 text-red-600 hover:bg-red-200 transition"
                >
                  Logout
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-medical-primary text-2xl"
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-medical-primary/10">
            {!token ? (
              <>
                <Link to="/" className="block py-2 text-medical-textPrimary">
                  Home
                </Link>
                <Link to="/login" className="block py-2 text-medical-primary font-semibold">
                  Login
                </Link>
                <Link to="/signup" className="block py-2 text-medical-primary font-semibold">
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                <Link to="/courses" className="block py-2 text-medical-textPrimary">
                  Courses
                </Link>
                <Link to="/ai-chatbot" className="block py-2 text-medical-textPrimary">
                  AI Helper
                </Link>
                <Link to="/profile" className="block py-2 text-medical-textPrimary">
                  Profile
                </Link>
                <button onClick={logout} className="block w-full text-left py-2 text-red-600 font-semibold">
                  Logout
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
