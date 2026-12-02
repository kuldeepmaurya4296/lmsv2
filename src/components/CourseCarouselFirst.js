"use client"
import React, {useState} from 'react'
import Image from 'next/image'
import roboto from '../../font'
import { ArrowLeftIcon, ArrowRightIcon } from '@/app/icons';
function CourseCarouselFirst() {
    const [carouselImages, setCarouselImages] = useState([
        { src: '/Book5.png', alt: 'Book5' },
        { src: '/GeminiBook1.png', alt: 'GeminiBook1' },
        { src: '/EthicsBook1.png', alt: 'EthicsBook1' }
      ]);
      const handleNextClick = () => {
        setCarouselImages(prevImages => {
          return [prevImages[1], prevImages[2], prevImages[0]];
        });
      };
    
      const handlePrevClick = () => {
        setCarouselImages(prevImages => {
          return [prevImages[2], prevImages[0], prevImages[1]];
        });
      };
  return (
    <>
        <div className="flex gap-5">
          <div className="bg-white flex justify-center items-center flex-col w-[60%] rounded-[8px]" style={{ boxShadow: "0 2px 2px rgba(104, 104, 104, 0.25)" }}>
            <div className={`${roboto.className} text-[16px] font-normal pl-2 p-5`}>AI Vidya Resources</div>
            <Image src={carouselImages[0].src} width={800} height={800} alt={carouselImages[0].alt} className="w-full h-full max-w-[100%] max-h-[70%]" />
            <div className="flex justify-center   w-full  gap-5">
              <button onClick={handlePrevClick} className="p-1 bg-[#f47c041a] text-white rounded-full">
                <ArrowLeftIcon/>
              </button>
              <button onClick={handleNextClick} className="p-1  bg-[#f47c041a] text-white rounded-full">
                <ArrowRightIcon/>
              </button>
            </div>
          </div>
          <div className="w-[40%] flex flex-col gap-5">
            <div className="bg-white flex flex-col justify-center items-center h-[50%] rounded-[8px]" style={{ boxShadow: "0 2px 2px rgba(104, 104, 104, 0.25)" }}>
              <Image src={carouselImages[1].src} width={100} height={100} alt={carouselImages[1].alt} />
            </div>
            <div className="bg-white flex flex-col h-[50%] justify-center items-center rounded-[8px]" style={{ boxShadow: "0 2px 2px rgba(104, 104, 104, 0.25)" }}>
              <Image src={carouselImages[2].src} width={100} height={100} alt={carouselImages[2].alt} />
            </div>
          </div>
        </div>
    </>
  )
}

export default CourseCarouselFirst
