import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useNavigation } from '../context/NavigationContext';
import './Preloader.css';

const DEFAULT_FRUITS = [
  { src: '/assets/svg/fruit-orange.svg', x: '14%', rotate: -18, scale: 1.0 },
  { src: '/assets/svg/fruit-strawberry.svg', x: '34%', rotate: 22, scale: 0.9 },
  { src: '/assets/svg/fruit-mulberry.svg', x: '56%', rotate: -12, scale: 0.95 },
  { src: '/assets/svg/fruit-orange.svg', x: '76%', rotate: 16, scale: 0.85 },
  { src: '/assets/svg/fruit-strawberry.svg', x: '88%', rotate: -24, scale: 0.78 },
];

export function Preloader() {
  const { preloaderDone, setPreloaderDone, siteConfig } = useNavigation();
  const rootRef = useRef(null);
  const counterTextRef = useRef(null);

  const preloaderEnabled = siteConfig?.preloader?.enabled !== false;
  const customImages = siteConfig?.preloader?.images;
  const fruits = DEFAULT_FRUITS.map((slot, idx) => ({
    ...slot,
    src: customImages?.[idx] || customImages?.[idx % (customImages?.length || 1)] || slot.src,
  }));

  useEffect(() => {
    if (preloaderDone) return undefined;

    if (!preloaderEnabled) {
      setPreloaderDone(true);
      return undefined;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setPreloaderDone(true);
      return undefined;
    }

    const counter = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.preloader__fruit',
        { y: '-22vh', opacity: 0 },
        {
          y: '108vh',
          opacity: 1,
          duration: 0.95,
          stagger: 0.06,
          ease: 'power1.in',
        }
      );

      gsap.to(counter, {
        val: 100,
        duration: 0.75,
        ease: 'power2.out',
        onUpdate: () => {
          if (counterTextRef.current) {
            counterTextRef.current.textContent = `${Math.round(counter.val)}%`;
          }
        },
        onComplete: () => {
          gsap.to(rootRef.current, {
            yPercent: -100,
            duration: 0.42,
            ease: 'power3.inOut',
            onComplete: () => setPreloaderDone(true),
          });
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, [preloaderDone, preloaderEnabled, setPreloaderDone]);

  if (preloaderDone || !preloaderEnabled) return null;

  return (
    <div ref={rootRef} className="preloader" aria-hidden="true">
      <div className="preloader__fruits">
        {fruits.map((fruit, idx) => (
          <img
            key={`${fruit.src}-${idx}`}
            src={fruit.src}
            alt=""
            className="preloader__fruit"
            style={{
              left: fruit.x,
              transform: `rotate(${fruit.rotate}deg) scale(${fruit.scale})`,
            }}
          />
        ))}
      </div>

      <div className="preloader__counter serif-heading">
        <span ref={counterTextRef}>0%</span>
      </div>
    </div>
  );
}
