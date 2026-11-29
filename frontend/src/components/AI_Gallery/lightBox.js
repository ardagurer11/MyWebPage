"use client"

import React, { useState, useEffect, useRef, useCallback } from 'react';

const Lightbox = ({ images, initialIndex, onClose, isOpen }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex || 0);
  const lightboxRef = useRef(null);

  const showPrevious = useCallback(() => setCurrentIndex((i) => (i - 1 + images.length) % images.length), [images.length]);
  const showNext = useCallback(() => setCurrentIndex((i) => (i + 1) % images.length), [images.length]);

  // Keep the page behind the lightbox from scrolling (matters on touch screens)
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        showPrevious();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    } else {
      document.removeEventListener('keydown', handleEscape);
    }

    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose, showPrevious, showNext]);

  // Close only when the dark backdrop itself is clicked/tapped, not the image, caption or buttons
  const handleClickOutside = (event) => {
    if (event.target === lightboxRef.current) {
      onClose();
    }
  };

  const navButtonClasses = "absolute top-1/2 -translate-y-1/2 bg-gray-200 bg-opacity-50 hover:bg-opacity-75 rounded-full p-3";

  return (
    <div
      ref={lightboxRef}
      className={`fixed top-0 left-0 w-full h-full bg-black bg-opacity-80 z-50 flex items-center justify-center transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      onClick={handleClickOutside}
    >
      <div className="flex flex-col items-center">
        <div className="relative">
          {images[currentIndex].type === 'video' ? (
            // key makes Previous/Next load the new video instead of reusing the old element
            <video
              key={images[currentIndex].url}
              src={images[currentIndex].url}
              poster={images[currentIndex].poster || undefined}
              controls
              autoPlay
              loop
              playsInline
              className="max-h-[80vh] max-w-[92vw] mx-auto rounded-lg shadow-lg bg-black"
            />
          ) : (
            <img
              src={images[currentIndex].url}
              alt={images[currentIndex].title || images[currentIndex].description || 'Image'}
              className="max-h-[80vh] max-w-[92vw] mx-auto rounded-lg shadow-lg object-contain transition-transform duration-300 ease-in-out"
            />
          )}

          <button
            className="absolute top-4 right-4 bg-gray-200 bg-opacity-50 hover:bg-opacity-75 rounded-full p-3"
            aria-label="Close"
            onClick={onClose}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {images.length > 1 && (
            <>
              <button className={`${navButtonClasses} left-2 sm:left-4`} aria-label="Previous image" onClick={showPrevious}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button className={`${navButtonClasses} right-2 sm:right-4`} aria-label="Next image" onClick={showNext}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}
        </div>

        {/* Hover captions on the grid never show on touch screens, so show the details here */}
        {(() => {
          const { title, description, createdBy, prompt } = images[currentIndex];
          if (!title && !description && !createdBy && !prompt) return null;
          return (
            <div className="mt-4 px-4 max-w-[92vw] sm:max-w-2xl text-center text-soft-beige space-y-1 break-words">
              {title && <p className="text-lg font-bold">{title}</p>}
              {description && <p>{description}</p>}
              {createdBy && <p className="text-sm opacity-75">Created with {createdBy}</p>}
              {prompt && <p className="text-sm italic opacity-75">Prompt: “{prompt}”</p>}
            </div>
          );
        })()}
      </div>
    </div>
  );
};

export default Lightbox;
