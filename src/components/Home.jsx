import React from 'react'
import Navbar from './Navbar'
import Hero from './Hero'
import Category from './Category'
import Values from './Values'
// import Products from './Products'
import Products from "./Products.jsx";
import Discount from './Discount.jsx'
import Process from './Process.jsx'
import Testimonial from './Testimonial.jsx'
import Footer from './Footer.jsx'

const Home = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Category/>
      <Values/>
      <Products/>
      <Discount/>
      <Process/>
      <Testimonial/>
      <Footer/>
    </div>
  )
}

export default Home
