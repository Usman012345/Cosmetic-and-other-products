import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function TextReveal({
  as: Tag = 'div',
  children,
  className = '',
  mode = 'line',
  delay = 0,
  immediate = false,
}) {
  const rootRef = useRef(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const targets = el.querySelectorAll(
      mode === 'chars' ? '.rvl-ink__char' : '.rvl-ink__line'
    );
    if (!targets.length) return undefined;

    const ctx = gsap.context(() => {
      const animProps = {
        yPercent: 112,
        opacity: mode === 'chars' && immediate ? 1 : 0,
      };

      const toProps = {
        yPercent: 0,
        opacity: 1,
        duration: mode === 'chars' ? 0.52 : 0.85,
        stagger: mode === 'chars' ? 0.012 : 0.08,
        delay,
        ease: 'power3.out',
      };

      if (!immediate) {
        toProps.scrollTrigger = {
          trigger: el,
          start: 'top 90%',
          once: true,
        };
      }

      gsap.fromTo(targets, animProps, toProps);
    }, rootRef);

    return () => ctx.revert();
  }, [delay, immediate, mode, children]);

  if (mode === 'chars' && typeof children === 'string') {
    const words = children.split(' ');
    return (
      <Tag
        ref={rootRef}
        className={`rvl-ink rvl-ink--chars ${className}`}
        data-text-reveal=""
        aria-label={children}
      >
        <span className="rvl-ink__mask" aria-hidden="true">
          {words.map((word, wIdx) => (
            <React.Fragment key={`${word}-${wIdx}`}>
              <span className="rvl-ink__word" style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
                {word.split('').map((char, cIdx) => (
                  <span key={`${char}-${cIdx}`} className="rvl-ink__char">
                    {char}
                  </span>
                ))}
              </span>
              {wIdx < words.length - 1 && ' '}
            </React.Fragment>
          ))}
        </span>
      </Tag>
    );
  }

  return (
    <Tag ref={rootRef} className={`rvl-ink ${className}`} data-text-reveal="">
      <span className="rvl-ink__mask">
        <span className="rvl-ink__line">{children}</span>
      </span>
    </Tag>
  );
}
