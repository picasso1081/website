'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import styles from './ImageComparison.module.css';
import Image from 'next/image';

interface ImageComparisonProps {
  before: string;
  after: string;
  alt: string;
  isActive: boolean;
}

const ImageComparison: React.FC<ImageComparisonProps> = ({ before, after, alt, isActive }) => {
  const [isResizing, setIsResizing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const startX = useRef(0);
  const startPosPx = useRef(0); 

  useEffect(() => {
    // When this slide becomes active, reset the slider position.
    if (isActive && containerRef.current) {
      containerRef.current.style.setProperty('--position', '50%');
    }
  }, [isActive]);

  const handleMouseDown = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current || !isActive) return;

    // Use requestAnimationFrame to ensure layout is calculated.
    requestAnimationFrame(() => {
      if (!containerRef.current) return;

      e.stopPropagation();
      setIsResizing(true);
      document.body.classList.add('grabbing-cursor');

      const rect = containerRef.current.getBoundingClientRect();
      const currentPositionPct = parseFloat(containerRef.current.style.getPropertyValue('--position'));

      startX.current = 'touches' in e ? e.touches[0].clientX : e.clientX;
      startPosPx.current = (currentPositionPct / 100) * rect.width;
    });
  }, [isActive]);

  const handleResize = useCallback((e: MouseEvent | TouchEvent) => {
    if (!containerRef.current || !isResizing) return;

    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const deltaX = clientX - startX.current;
    
    const newUnclampedPx = startPosPx.current + deltaX;

    const rect = containerRef.current.getBoundingClientRect();
    const containerWidth = rect.width;
    const iconWidth = 50;
    const buffer = 2;

    const minPx = (iconWidth / 2) + buffer;
    const maxPx = containerWidth - (iconWidth / 2) - buffer;

    const newClampedPx = Math.max(minPx, Math.min(maxPx, newUnclampedPx));

    const newPct = (newClampedPx / containerWidth) * 100;

    containerRef.current.style.setProperty('--position', `${newPct}%`);
  }, [isResizing]);

  const handleMouseUp = useCallback(() => {
    setIsResizing(false);
    document.body.classList.remove('grabbing-cursor');
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleResize);
    window.addEventListener('touchmove', handleResize);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchend', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleResize);
      window.removeEventListener('touchmove', handleResize);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [handleResize, handleMouseUp]);

  return (
    <div
      ref={containerRef}
      className={styles.imageComparison}
    >
      <div className={styles.afterImage}>
        <Image src={after} alt={alt} fill sizes="(max-width: 960px) 100vw, 960px" />
      </div>
      <Image 
        src={before} 
        alt={alt} 
        fill 
        sizes="(max-width: 960px) 100vw, 960px"
        className={styles.beforeImage}
      />
      <div 
        className={styles.slider}
        onMouseDown={handleMouseDown}
        onTouchStart={handleMouseDown}
      >
        <div className={styles.sliderIcon}>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 17l-5-5 5-5m2 10l5-5-5-5" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default ImageComparison;
