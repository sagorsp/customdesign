import React from 'react';

const images = [
  '/images/slider/1.jpg',
  '/images/slider/2.jpg',
  '/images/slider/3.jpg',
  '/images/slider/4.jpg',
  '/images/slider/5.jpg',
  '/images/slider/6.jpg',
  '/images/slider/7.jpg',
  '/images/slider/8.jpg',
];

const numImages = images.length;
const angle = 360 / numImages; 
const radiusInPx = 300; 

function ImageSlider3D() {
  return (
    <div className="flex justify-center items-center h-96 perspective-1000">
      
      <div className="relative w-64 h-96 transform-style-preserve-3d animate-rotate3D">
        
        {images.map((src, index) => (
          <div
            key={index}
            className="absolute w-64 h-96 rounded-lg shadow-xl"
            style={{
              backgroundImage: `url(${src})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              transform: `rotateY(${index * angle}deg) translateZ(${radiusInPx}px)`,
            }}
          >
          </div>
        ))}

      </div>
    </div>
  );
}

export default ImageSlider3D;