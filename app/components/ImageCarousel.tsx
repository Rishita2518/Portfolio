'use client';

import { useState, useEffect } from 'react';

const images = [
  '/image-1.jpg',
  '/image-2.jpg',
];

export default function ImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000); // Auto-advance every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-[400px] h-[400px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/50">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-200/20 to-purple-200/20 mix-blend-overlay z-10"></div>
      {images.map((image, index) => (
        <img
          key={index}
          src={image}
          alt={`Image ${index + 1}`}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ${
            index === currentIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
          }`}
        />
      ))}
      
      {/* Pagination Dots */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentIndex
                ? 'w-8 h-3 bg-white shadow-lg'
                : 'w-3 h-3 bg-white/50 hover:bg-white/80 hover:scale-125'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
