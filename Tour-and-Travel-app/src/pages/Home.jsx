import React from 'react'
import { Navbar, HeroSection, SearchBar, PopularTours,
  WhyChooseUs, TopDestination, Reviews, Footer
 } from '../components'

function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <SearchBar />
      <PopularTours />
      <WhyChooseUs />
      <TopDestination />
      <Reviews />
      <Footer />
    </>
  )
}

export default Home