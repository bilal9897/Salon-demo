'use client';

import React from 'react';

export const AuraBackground: React.FC = () => {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-background">
      <div className="absolute inset-0">
        <div
          className="aura-blob md:aura-a left-[-10%] top-[5%] h-[60vw] w-[60vw]"
          style={{ background: 'radial-gradient(circle, rgba(42,51,64,0.65) 0%, transparent 70%)' }}
        />
        <div
          className="aura-blob md:aura-b right-[-15%] top-[30%] h-[55vw] w-[55vw]"
          style={{ background: 'radial-gradient(circle, rgba(25,34,44,0.65) 0%, transparent 70%)' }}
        />
        <div
          className="aura-blob md:aura-c bottom-[-20%] left-[20%] h-[50vw] w-[50vw] opacity-40"
          style={{ background: 'radial-gradient(circle, rgba(34,43,56,0.55) 0%, transparent 70%)' }}
        />
        <div
          className="aura-blob md:aura-a right-[10%] top-[-20%] h-[35vw] w-[35vw] opacity-40"
          style={{ background: 'radial-gradient(circle, rgba(18,24,32,0.55) 0%, transparent 70%)' }}
        />
      </div>
      <div className="grain absolute inset-0 opacity-60" />
    </div>
  );
};
