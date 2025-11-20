import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import { FeaturesSection, CoursesPreview, StatsSection, TestimonialsSection, CTASection, Footer } from '../components/stubs'

const LandingPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-medical-background to-medical-surface">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <CoursesPreview />
      <StatsSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  )
}

export default LandingPage
