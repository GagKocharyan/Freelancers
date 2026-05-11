// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

// import required modules
import { Pagination } from 'swiper/modules';
import { PortfolioItem } from '../PortfolioSection/PortfolioItem';
import { useContext, useEffect, useState } from 'react';
import { GeneralContext } from '../../context/GeneralContext';

export default function SwiperSlider({ slides }) {
    const {screenWidth} = useContext(GeneralContext)
    const perView = screenWidth < 510 ? 1 : screenWidth < 768  ? 2 : 3

  return (
    <>
      <Swiper
        slidesPerView={perView}
        spaceBetween={30}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        style={{'--grid': `repeat(${perView}, 1fr)`}}
        className="mySwiper"
      >

      {slides?.map((item) => (
        <SwiperSlide key={item.id}>
            <PortfolioItem item={item} />
        </SwiperSlide>
      ))}

      </Swiper>
    </>
  );
}