'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import ImageComparison from './ImageComparison';
import type { Carousel } from 'bootstrap';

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
  const carouselRef = useRef<HTMLDivElement>(null);
  const carouselInstanceRef = useRef<Carousel | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const carouselElement = carouselRef.current;
    if (!carouselElement) return;

    const handleSlide = (event: any) => {
      setActiveIndex(event.to);
    };

    import('bootstrap/js/dist/carousel').then(CarouselModule => {
      const Carousel = CarouselModule.default;
      const carouselInstance = new Carousel(carouselElement, {
        interval: 5000,
        ride: 'carousel'
      });
      carouselInstanceRef.current = carouselInstance;
      carouselInstance.cycle();

      carouselElement.addEventListener('slid.bs.carousel', handleSlide);
    });

    return () => {
      if (carouselInstanceRef.current) {
        carouselInstanceRef.current.dispose();
      }
      if (carouselElement) {
        carouselElement.removeEventListener('slid.bs.carousel', handleSlide);
      }
    };
  }, []);

  return (
    <div
      ref={carouselRef}
      id="imageCarousel"
      className="carousel slide"
      style={{ maxWidth: '1000px', margin: '50px auto' }}
    >
      <div className="carousel-indicators">
        {images.map((_, index) => (
          <button
            key={index}
            type="button"
            data-bs-target="#imageCarousel"
            data-bs-slide-to={index}
            className={index === activeIndex ? 'active' : ''}
            aria-current={index === activeIndex ? 'true' : 'false'}
            aria-label={`Slide ${index + 1}`}
          ></button>
        ))}
      </div>
      <div
        className="carousel-inner"
        style={{ height: '500px', borderRadius: '15px', overflow: 'hidden', backgroundColor: '#f0f0f0' }}
      >
        {images.map((image, index) => (
          <div
            key={index}
            className={`carousel-item ${index === activeIndex ? 'active' : ''}`}
            style={{ height: '100%' }}
          >
            {image.type === 'single' ? (
                <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  style={{ objectFit: 'cover' }}
                  sizes="(max-width: 1000px) 100vw, 1000px"
                />
              </div>
            ) : (
              <ImageComparison
                before={image.before}
                after={image.after}
                alt={image.alt}
                isActive={index === activeIndex}
              />
            )}
          </div>
        ))}
      </div>
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#imageCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#imageCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
};

export default CarouselComponent;
