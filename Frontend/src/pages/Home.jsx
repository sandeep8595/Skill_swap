import React from 'react'
import Navbar from '../component/Navbar'
import HeroCard from '../component/HeroCard'
import WorkList from '../component/WorkList'
import Footer from '../component/Footer'

const Home = () => {
  return <>

  <div className=' min-h-screen w-full'>

    <Navbar/>
    <HeroCard/>
    <WorkList/>
    <Footer/>

  </div>
  
  </>
}

export default Home