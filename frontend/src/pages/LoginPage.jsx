import React from 'react'
import Navbar from '../components/Navbar'

const LoginPage = () => {
  return (
    <div className="min-h-screen pt-20">
      <Navbar />
      <div className="max-w-md mx-auto mt-10 p-8 glass rounded-2xl">
        <h1 className="text-3xl font-bold font-poppins text-medical-primary mb-6">Login</h1>
        <form className="space-y-4">
          <input type="email" placeholder="Email" className="w-full p-3 rounded-xl border border-medical-primary/20 outline-none focus:border-medical-primary" />
          <input type="password" placeholder="Password" className="w-full p-3 rounded-xl border border-medical-primary/20 outline-none focus:border-medical-primary" />
          <button type="submit" className="w-full py-3 gradient-medical text-white rounded-xl font-semibold">Login</button>
        </form>
      </div>
    </div>
  )
}

export default LoginPage
