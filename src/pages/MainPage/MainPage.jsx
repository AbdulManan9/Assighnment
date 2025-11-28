import React from 'react'
import Navbar from '../../componend/Navbar'
import SectionOne from '../../componend/SectionOne'
import Section2 from '../../componend/Section2'
import SectionThree from '../../componend/SectionThree'
import SectionFour from '../../componend/SectionFour'
import SectionFive from '../../componend/SectionFive'
import Footer from '../../componend/Footer'



const MainPage = () => {
  return (
    <div>
      <Navbar/>
      <SectionOne/>
      <Section2/>
      <SectionThree/>
      <SectionFour/>
      <SectionFive/>
      <Footer/>
    </div>
  )
}

export default MainPage
