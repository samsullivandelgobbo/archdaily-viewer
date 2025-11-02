'use client';

import { useState, useEffect } from 'react';
import { ParsedProject } from '@/lib/parser';

interface ImageCarouselProps {
  images: ParsedProject['gallery_images'];
}

export default function ImageCarousel({ images }: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  if (!images || images.length === 0) {
    return null;
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const goToImage = (index: number) => {
    setCurrentIndex(index);
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        goToPrevious();
      } else if (e.key === 'ArrowRight') {
        goToNext();
      } else if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen]);

  const currentImage = images[currentIndex];

  return (
    <>
      {/* Main Carousel */}
      <div className="bg-white border border-black">
        {/* Carousel Header */}
        <div className="border-b border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h3 className="text-xs uppercase tracking-wider text-black/40">
              Project Gallery
            </h3>
            <span className="text-xs text-black/40">
              {currentIndex + 1} / {images.length}
            </span>
          </div>
          <button
            onClick={toggleFullscreen}
            className="px-3 py-1 border border-black text-xs uppercase tracking-wider hover:bg-black hover:text-white transition"
          >
            Fullscreen
          </button>
        </div>

        {/* Main Image Display */}
        <div className="relative bg-black/5">
          <img
            src={currentImage.url_large}
            alt={`Gallery image ${currentIndex + 1}`}
            className="w-full h-auto max-h-[70vh] object-contain"
          />

          {/* Navigation Arrows */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white border border-black hover:bg-black hover:text-white transition flex items-center justify-center"
            aria-label="Previous image"
          >
            ←
          </button>
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white border border-black hover:bg-black hover:text-white transition flex items-center justify-center"
            aria-label="Next image"
          >
            →
          </button>
        </div>

        {/* Thumbnail Grid */}
        <div className="border-t border-black p-4">
          <div className="grid grid-cols-6 md:grid-cols-10 lg:grid-cols-12 gap-1">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => goToImage(index)}
                className={`aspect-square border transition ${
                  index === currentIndex
                    ? 'border-black border-2'
                    : 'border-black/20 hover:border-black'
                }`}
              >
                <img
                  src={image.url}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Modal */}
      {isFullscreen && (
        <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
          <button
            onClick={toggleFullscreen}
            className="absolute top-4 right-4 w-12 h-12 bg-white text-black hover:bg-white/90 transition flex items-center justify-center text-2xl"
            aria-label="Close fullscreen"
          >
            ×
          </button>

          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white text-black hover:bg-white/90 transition flex items-center justify-center"
            aria-label="Previous image"
          >
            ←
          </button>

          <img
            src={currentImage.url_large}
            alt={`Gallery image ${currentIndex + 1}`}
            className="max-w-[90vw] max-h-[90vh] object-contain"
          />

          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white text-black hover:bg-white/90 transition flex items-center justify-center"
            aria-label="Next image"
          >
            →
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white px-4 py-2 text-xs text-black">
            {currentIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  );
}
