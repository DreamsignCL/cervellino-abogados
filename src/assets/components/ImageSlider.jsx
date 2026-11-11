import { useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';

const ImageSlider = ({ images = [], interval = 4000, label = 'Galería de imágenes', link, linkLabel = 'Abrir enlace' }) => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(null);
  const total = images.length;

  const goTo = (index) => setCurrent((index + total) % total);
  const next = () => goTo(current + 1);
  const prev = () => goTo(current - 1);

  // Avance automático (se reinicia al cambiar de slide manualmente)
  useEffect(() => {
    if (paused || total < 2) return;
    const timer = setTimeout(() => setCurrent((c) => (c + 1) % total), interval);
    return () => clearTimeout(timer);
  }, [current, paused, total, interval]);

  // Swipe en móviles
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 50) diff < 0 ? next() : prev();
    touchStartX.current = null;
  };

  if (total === 0) return null;

  const slides = images.map((image, index) => (
    <img
      key={image.src}
      src={image.src}
      alt={image.alt}
      className={`image-slider__slide ${index === current ? 'is-active' : ''}`}
      aria-hidden={index !== current}
      loading="lazy"
    />
  ));

  return (
    <div
      className="image-slider"
      role="region"
      aria-roledescription="carrusel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="image-slider__track">
        {link ? (
          <a className="image-slider__link" href={link} target="_blank" rel="noopener noreferrer" title={linkLabel}>
            {slides}
          </a>
        ) : (
          slides
        )}

        {total > 1 && (
          <>
            <button type="button" className="image-slider__arrow image-slider__arrow--prev" onClick={prev} aria-label="Imagen anterior">
              <FontAwesomeIcon icon={faChevronLeft} />
            </button>
            <button type="button" className="image-slider__arrow image-slider__arrow--next" onClick={next} aria-label="Imagen siguiente">
              <FontAwesomeIcon icon={faChevronRight} />
            </button>
          </>
        )}
      </div>

      {total > 1 && (
        <div className="image-slider__dots">
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              className={`image-slider__dot ${index === current ? 'is-active' : ''}`}
              onClick={() => goTo(index)}
              aria-label={`Ir a la imagen ${index + 1}`}
              aria-current={index === current}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageSlider;
