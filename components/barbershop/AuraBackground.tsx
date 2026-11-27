'use client';

import React from 'react';

export const AuraBackground: React.FC = () => {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-background">
      <div className="absolute inset-0">
        <div className="aura-blob aura-a left-[-10%] top-[5%] h-[60vw] w-[60vw] bg-aura-1" />
        <div className="aura-blob aura-b right-[-15%] top-[30%] h-[55vw] w-[55vw] bg-aura-2" />
        <div className="aura-blob aura-c bottom-[-20%] left-[20%] h-[50vw] w-[50vw] bg-aura-3 opacity-40" />
        <div className="aura-blob aura-a right-[10%] top-[-20%] h-[35vw] w-[35vw] bg-aura-4 opacity-40" />
      </div>
      <div className="absolute left-0 top-0 hidden h-[600px] w-[600px] rounded-full bg-foreground/[0.04] blur-3xl md:block" />
      <div className="grain absolute inset-0 opacity-80" />
    </div>
  );
};
