
import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import CategorySection from './components/CategorySection'
import FeaturedProducts from './components/FeaturedProducts'
import AboutSection from './components/AboutSection'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import Marquee from './components/Marquee'
import './App.css'

function App() {
  return (
    <div className="app">
      <div className="noise-overlay"></div>
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>
      <div className="bg-blob blob-3"></div>

      <Header />
      <main>
        <Hero />
        <Marquee text="100% Plant Based • Cruelty Free • Handmade with Love • Sustainable Packaging • Paraben Free •" />
        <CategorySection />
        <FeaturedProducts />
        <Testimonials />
        <AboutSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
