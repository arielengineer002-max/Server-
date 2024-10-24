import React from 'react';
import Link from 'next/link';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

const Banner = () => {
  return (
    <>
      
      <Swiper 
      autoplay={{
        delay: 5000,
        pauseOnMouseEnter: true,
      }}
      modules={[Autoplay]}
      className="section-swiper my-custom-swiper"
      speed={700} 
  effect="slide"
    >
      <SwiperSlide className='banner-wrapper-area'>
        <div className='container'>
          <div className='banner-wrapper-content'>
          <h2>Connect with vendors...</h2>
            <h6>
              We have a <span className="color-0ec6c6">vibrant marketplace</span> where collaboration thrives between Market Managers and Vendors. Our platform is designed to streamline the way you connect, negotiate, and <span className="color-0ec6c6">grow your business.</span>
            </h6>
          </div>
        </div>
      </SwiperSlide>

      <SwiperSlide className='second-banner-wrapper-area'>
        <div className='container'>
          <div className='banner-wrapper-content'>
          <h2>Are you a Vendor?</h2>
            <h6>
            As a <span className="color-0ec6c6">Vendor</span>, you will have the opportunity to receive offers from Market Managers actively seeking quality
                 products. Responding to these offers allows you to <span className="color-0ec6c6">negotiate</span> the terms that work best for your business.
            </h6>
          </div>
        </div>
      </SwiperSlide>

      <SwiperSlide className='third-banner-wrapper-area'>
        <div className='container'>
          <div className='banner-wrapper-content'>
            <h2>Are you a Market Manager?</h2>
            <h6>
            As a <span className="color-0ec6c6">Market Manager</span>, you will explore detailed product listings, complete with images, descriptions, and pricing. This comprehensive information enables you to make
            </h6>
          </div>
        </div>
      </SwiperSlide>

      
    </Swiper>
  

  

    </>
  );
};

export default Banner;
