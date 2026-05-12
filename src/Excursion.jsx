import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import "./Excursion.css";

function Excursion() {
  const [slidesToShow, setSlidesToShow] = useState(3);

  // Responsiveness logic
  useEffect(() => {
    const updateSlides = () => {
      if (window.innerWidth < 600) {
        setSlidesToShow(1);
      } else if (window.innerWidth < 992) {
        setSlidesToShow(2);
      } else {
        setSlidesToShow(3);
      }
    };

    updateSlides();
    window.addEventListener("resize", updateSlides);
    return () => window.removeEventListener("resize", updateSlides);
  }, []);

  // Yahan aap apni purani ghumne wali photos ka path daal dena
  const images = [
    "/travel/e1.jpeg",
    "/travel/e2.jpeg",
    "/travel/e3.jpeg",
    "/travel/e4.jpeg",
    "/travel/e5.jpeg",
    "/travel/e6.jpeg",
    
  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 800,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500, // Thoda slow rakha hai taaki log photos dekh sakein
    pauseOnHover: false,
    arrows: false,
  };

  return (
    <section className="ex-section">
      <div className="ex-header">
        <h2>Annual Educational Excursion</h2>
        <p>
          Learning beyond the classroom! We organize yearly trips to historical 
          places and science centers to explore the world together.
        </p>
      </div>

      <div className="ex-slider-wrapper">
        <Slider key={slidesToShow} {...settings}>
          {images.map((img, i) => (
            <div className="ex-card" key={i}>
              <img src={img} alt="Excursion Trip" />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}

export default Excursion;