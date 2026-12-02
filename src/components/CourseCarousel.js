// components/CourseCarousel.js

import React from 'react';
import Slider from 'react-slick';
import Image from 'next/image';
import { useMediaQuery } from 'react-responsive';

const CourseCarousel = () => {
  const isMobile = useMediaQuery({ maxWidth: 768 });

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    customPaging: (i) => (
      <div
        style={{
          width: '30px',
          color: 'blue',
        }}
      >
        {i + 1}
      </div>
    ),
    dotsClass: 'slick-dots slick-thumb',
  };

  const courses = [
    { src: '/Course.png', alt: 'Course 1' },
    { src: '/Course.png', alt: 'Course 2' },
    { src: '/Course.png', alt: 'Course 3' },
  ];

  return (
    <div className="mx-24">
      {isMobile ? (
        <Slider {...settings}>
          {courses.map((course, index) => (
            <div key={index} className="flex justify-center items-center">
              <Image
                src={course.src}
                alt={course.alt}
                width={370}
                height={242}
                layout="responsive"
                className="w-full max-w-[370px] h-full max-h-[242px]"
              />
            </div>
          ))}
        </Slider>
      ) : (
        <div className="grid grid-cols-3 gap-7">
          {courses.map((course, index) => (
            <div key={index} className="flex justify-center items-center">
              <Image
                src={course.src}
                alt={course.alt}
                width={370}
                height={242}
                layout="responsive"
                className="w-full max-w-[370px] h-full max-h-[242px]"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CourseCarousel;
