import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import './PageTransitionCurtain.css';

export function PageTransitionCurtain() {
  const { curtainPhase } = useNavigation();

  if (curtainPhase === 'idle') return null;

  return (
    <div
      className={`page-curtain page-curtain--${curtainPhase}`}
      aria-hidden="true"
    >
      <div className="page-curtain__mark">
        <span className="page-curtain__diamond">◆</span>
      </div>
    </div>
  );
}
