import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  }

  return (
    <div className="min-h-screen pt-20 pb-20 px-4 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute top-10 left-10 w-72 h-72 rounded-full bg-medical-secondary/10 blur-3xl"
          animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-10 right-10 w-72 h-72 rounded-full bg-medical-primary/10 blur-3xl"
          animate={{ y: [0, -30, 0], x: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <motion.div
        className="max-w-6xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div
          variants={itemVariants}
          className="inline-block mb-6"
        >
          <span className="px-4 py-2 rounded-full bg-medical-secondary/20 text-medical-primary text-sm font-semibold">
            ✨ Welcome to MedLearn
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl font-poppins font-bold mb-6 text-medical-primary"
        >
          Master Medical Science
          <br />
          <span className="text-transparent bg-clip-text gradient-medical">
            With AI
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          variants={itemVariants}
          className="text-xl text-medical-textPrimary/70 mb-8 max-w-2xl mx-auto"
        >
          Learn anatomy, physiology, pharmacology and more with interactive 3D models, AI guidance, and expert instructors. Perfect for medical students and healthcare professionals.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex gap-4 justify-center flex-wrap"
        >
          <Link
            to="/signup"
            className="px-8 py-4 rounded-2xl gradient-medical text-white font-semibold hover:shadow-medical-lg transition transform hover:-translate-y-1"
          >
            Start Learning Free
          </Link>
          <Link
            to="/courses"
            className="px-8 py-4 rounded-2xl border-2 border-medical-primary text-medical-primary hover:bg-medical-primary/10 font-semibold transition"
          >
            Browse Courses
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-3 gap-6 mt-16 max-w-2xl mx-auto"
        >
          {[
            { label: '50K+', desc: 'Students' },
            { label: '200+', desc: 'Courses' },
            { label: '4.9/5', desc: 'Rating' }
          ].map((stat, i) => (
            <div key={i} className="glass p-4 rounded-2xl">
              <div className="text-2xl font-bold text-medical-primary">{stat.label}</div>
              <div className="text-sm text-medical-textPrimary/60">{stat.desc}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  )
}

export default HeroSection
