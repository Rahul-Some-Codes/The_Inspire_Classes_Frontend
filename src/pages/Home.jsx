import React from 'react';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import "bootstrap/dist/css/bootstrap.min.css";

// Components Import (Check paths as per your folder structure)
import HomeCarousel from '../HomeCarousel';
import NextKnow from '../NextKnow';
import Courses from '../Courses';
import WhyChoose from '../WhyChoose';
import Faculty from '../Faculty';
import Excursion from '../Excursion';
import Footer from "../Footer";

function Home() {
  return (
    <>
      <HomeCarousel/>
      <NextKnow />
      <Courses />
      <WhyChoose />
      <Faculty />
      <Excursion />
      <Footer />
    </>
  );
}

export default Home;