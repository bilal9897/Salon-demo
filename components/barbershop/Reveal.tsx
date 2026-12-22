'use client';

import React from 'react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Ensures all section content renders immediately visible in SSR HTML and initial paint
 * without gating readability behind JavaScript IntersectionObserver or scroll animations.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
}) => {
  return <div className={className}>{children}</div>;
};
