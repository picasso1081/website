
'use client';
import { useState } from 'react';
import Image from 'next/image';
import Carousel from 'react-bootstrap/Carousel';
import ImageComparison from './ImageComparison';

interface SingleImage {
  type: 'single';
  src: string;
  alt: string;
}

interface ComparisonImage {
  type: 'comparison';
  before: string;
  after: string;
  alt: string;
}

type CarouselImage = SingleImage | ComparisonImage;

interface CarouselProps {
  images: CarouselImage[];
}

const CarouselComponent: React.FC<CarouselProps> = ({ images }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleSelect = (selectedIndex: number) => {
    setActiveIndex(selectedIndex);
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <Carousel 
            activeIndex={activeIndex} 
            onSelect={handleSelect} 
            interval={5000} 
            indicators={true}
            controls={true}
          >
            {images.map((image, index) => (
              <Carousel.Item key={index}>
                <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%' }}>
                  {image.type === 'single' ? (
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      style={{ objectFit: 'cover' }}
                      sizes="(max-width: 1000px) 100vw, 1000px"
                    />
                  ) : (
                    <ImageComparison
                      before={image.before}
                      after={image.after}
                      alt={image.alt}
                      isActive={index === activeIndex}
                    />
                  )}
                </div>
              </Carousel.Item>
            ))}
          </Carousel>
        </div>
      </div>
    </div>
  );
};

export default CarouselComponent;
