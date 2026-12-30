import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextReveal } from './TextReveal';
import './PageHero.css';

gsap.registerPlugin(ScrollTrigger);

export function PageHero({ title, coverImage }) {
  const heroRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const img = imgRef.current;
    if (!hero || !img) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { yPercent: 0 },
        {
          yPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, [coverImage]);

  return (
    <section ref={heroRef} className="page-hero">
      <div className="grid-12">
        <div className="page-hero__title-col">
          <TextReveal as="h1" className="page-hero__title serif-heading" mode="chars" immediate>
            {title}
          </TextReveal>
        </div>

        {coverImage && (
          <div className="page-hero__cover-wrap">
            <img ref={imgRef} src={coverImage} alt={title} className="page-hero__cover-img" />
          </div>
        )}
      </div>
    </section>
  );
}
