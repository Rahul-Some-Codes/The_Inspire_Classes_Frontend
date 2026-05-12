import React, { useState } from "react";
import { Carousel } from "react-bootstrap";
import { FaPause, FaPlay } from "react-icons/fa";

import "./HomeCarousel.css";

function HomeCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  return (
    <div className="ms-carousel-wrapper">
      <Carousel
        activeIndex={index}
        onSelect={handleSelect}
        controls={false}
        indicators={false}
        interval={paused ? null : 2000}
        fade
      >
        <Carousel.Item>
          <img className="d-block w-100 ms-carousel-img" src="/image/banner_01.png" />
        </Carousel.Item>

        <Carousel.Item>
          <img className="d-block w-100 ms-carousel-img" src="/image/banner_02.png" />
        </Carousel.Item>

        <Carousel.Item>
          <img className="d-block w-100 ms-carousel-img" src="/image/banner_03.png" />
        </Carousel.Item>

        <Carousel.Item>
          <img className="d-block w-100 ms-carousel-img" src="/image/banner_04.png" />
        </Carousel.Item>

        <Carousel.Item>
          <img className="d-block w-100 ms-carousel-img" src="/image/banner_05.png" />
        </Carousel.Item>
      </Carousel>

      {/* --- CUSTOM MICROSOFT CONTROLS --- */}
      <div className="ms-controls">

        {/* Pause / Play */}
        <button className="ms-icon" onClick={() => setPaused(!paused)}>
          {paused ? <FaPlay size={15} /> : <FaPause size={15} />}
        </button>

        {/* Previous Button: index 0 se seedha 4 par jaye */}
        <button
          className="ms-icon"
          onClick={() => setIndex(index === 0 ? 4 : index - 1)}
        >
          ‹
        </button>

        {/* Indicators: 5 dots ke liye [0, 1, 2, 3, 4] ka array */}
        <div className="ms-indicators">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className={i === index ? "dot active-dot" : "dot"}
              onClick={() => setIndex(i)}
            ></span>
          ))}
        </div>

        {/* Next Button: index 4 se wapas 0 par aaye */}
        <button
          className="ms-icon"
          onClick={() => setIndex(index === 4 ? 0 : index + 1)}
        >
          ›
        </button>
      </div>
    </div>
  );
}

export default HomeCarousel;
