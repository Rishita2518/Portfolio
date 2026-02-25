'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

const images = [
  '/image-1.jpg',
  '/image-2.jpg',
  '/image-3.jpg',
  '/image-4.jpg',
  // Add more images as needed
];

export default function StackedImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

 const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 3000); // Auto-rotate every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="relative h-80 md:h-96 flex items-center justify-center overflow-visible">
        {images.map((image, index) => {
          const isActive = index === currentIndex;
          const isPrev = index === (currentIndex - 1 + images.length) % images.length;
          const isNext = index === (currentIndex + 1) % images.length;

          let transform = '';
          let scale = 0.8;
          let opacity = 0.6;
          let zIndex = 1;
          let blur = 'blur(4px)';

          if (isActive) {
            transform = 'translateX(0) rotate(0deg)';
            scale = 1;
            opacity = 1;
            zIndex = 10;
            blur = 'blur(0px)';
          } else if (isPrev) {
            transform = 'translateX(-20%) rotate(-8deg)';
            scale = 0.9;
            opacity = 0.7;
            zIndex = 5;
            blur = 'blur(2px)';
          } else if (isNext) {
            transform = 'translateX(20%) rotate(8deg)';
            scale = 0.9;
            opacity = 0.7;
            zIndex = 5;
            blur = 'blur(2px)';
          } else {
            // Hidden images
            transform = index < currentIndex ? 'translateX(-40%) rotate(-15deg)' : 'translateX(40%) rotate(15deg)';
            scale = 0.7;
            opacity = 0.3;
            zIndex = 1;
            blur = 'blur(6px)';
          }

          return (
            <div
              key={index}
              className="absolute transition-all duration-700 ease-out rounded-2xl overflow-hidden border-4 border-white shadow-2xl"
              style={{
                transform: `${transform} scale(${scale})`,
                opacity,
                zIndex,
                filter: blur,
                width: '220px',
                height: '320px',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-pink-200/20 to-purple-200/20 mix-blend-overlay"></div>
              <Image
                src={image}
                alt={`Portfolio image ${index + 1}`}
                fill
                className="object-cover"
              />
            </div>
          );
        })}
      </div>

      {/* Pagination Dots */}
      <div className="flex justify-center mt-8 space-x-3">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentIndex
                ? 'w-8 h-3 bg-gradient-to-r from-[#F57799] to-[#FB9B8F] shadow-lg'
                : 'w-3 h-3 bg-gray-300 hover:bg-[#F57799]/50 hover:scale-125'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
