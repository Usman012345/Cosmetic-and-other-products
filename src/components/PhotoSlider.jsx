import React, { useRef, useState } from 'react';
import './PhotoSlider.css';

export function PhotoSlider({ images = [], title = 'Photo gallery' }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef(null);

  if (!images || images.length === 0) return null;

  const prev = () => setActiveIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setActiveIndex((i) => (i + 1) % images.length);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || images.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = endX - touchStartX.current;
    if (diff > 40) prev();
    else if (diff < -40) next();
    touchStartX.current = null;
  };

  return (
    <div className="photo-slider">
      <div className="photo-slider__header">
        <span className="photo-slider__label">{title}</span>
        {images.length > 1 && (
          <div className="photo-slider__controls">
            <button type="button" onClick={prev} aria-label="Previous photo" className="photo-slider__btn">
              ←
            </button>
            <span className="photo-slider__counter">
              {String(activeIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
            </span>
            <button type="button" onClick={next} aria-label="Next photo" className="photo-slider__btn">
              →
            </button>
          </div>
        )}
      </div>

      <div
        className="photo-slider__viewport"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="photo-slider__track"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {images.map((src, idx) => (
            <div key={`${src}-${idx}`} className="photo-slider__slide">
              <img src={src} alt={`${title} ${idx + 1}`} className="photo-slider__img" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
