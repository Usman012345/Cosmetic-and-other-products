import React from 'react';
import { TextReveal } from './TextReveal';
import './PageIntro.css';

export function PageIntro({ text, subtext }) {
  return (
    <section className="page-intro">
      <div className="grid-12">
        <div className="page-intro__inner">
          <div className="diamond-divider" aria-hidden="true">
            <span>◆</span>
          </div>
          <TextReveal as="h2" className="page-intro__headline serif-heading">
            {text}
          </TextReveal>
          {subtext && <p className="page-intro__subtext">{subtext}</p>}
        </div>
      </div>
    </section>
  );
}
