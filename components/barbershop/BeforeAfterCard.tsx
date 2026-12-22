'use client';

import React, { useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BeforeAfterPair } from '@/lib/types';

interface BeforeAfterCardProps {
  pair: BeforeAfterPair;
  totalPairs: number;
  priority?: boolean;
}

export const BeforeAfterCard: React.FC<BeforeAfterCardProps> = ({
  pair,
  totalPairs,
  priority = false,
}) => {
  const [position, setPosition] = useState<number>(50);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragModeRef = useRef<'none' | 'handle' | 'pending' | 'active'>('none');
  const startCoordRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const updateFromClientX = useCallback((clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(0, Math.min(100, pct)));
  }, []);

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    startCoordRef.current = { x: e.clientX, y: e.clientY };
    if (e.pointerType === 'mouse') {
      dragModeRef.current = 'active';
      e.currentTarget.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    } else {
      // Allow vertical scrolling on touch unless horizontal drag intent is clear
      dragModeRef.current = 'pending';
    }
  };

  const handleHandlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    dragModeRef.current = 'handle';
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragModeRef.current === 'none') return;

    if (dragModeRef.current === 'pending') {
      const dx = Math.abs(e.clientX - startCoordRef.current.x);
      const dy = Math.abs(e.clientY - startCoordRef.current.y);
      if (dy > 8 && dy >= dx) {
        dragModeRef.current = 'none';
        return;
      }
      if (dx > 8 && dx > dy) {
        dragModeRef.current = 'active';
      } else {
        return;
      }
    }

    updateFromClientX(e.clientX);
  };

  const endDrag = () => {
    dragModeRef.current = 'none';
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(0, p - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(100, p + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(100);
    }
  };

  return (
    <article className="rounded-2xl overflow-hidden border border-white/10 bg-[#141417] ios-hardware-card shadow-2xl transition-colors duration-300 hover:border-bronze flex flex-col">
      {/* Interactive Comparison Stage */}
      <div
        ref={stageRef}
        onPointerDown={handleStagePointerDown}
        onPointerMove={handleStagePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        style={{ touchAction: 'pan-y' }}
        className="relative aspect-[3/4] w-full overflow-hidden bg-[#0b0b0d] select-none cursor-ew-resize"
      >
        {/* Right Side: AFTER Image (base layer) */}
        <Image
          src={pair.afterImage}
          alt={pair.afterAlt}
          fill
          priority={priority}
          fetchPriority={priority ? 'high' : undefined}
          loading={priority ? 'eager' : 'lazy'}
          draggable={false}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-[50%_28%] pointer-events-none select-none"
        />

        {/* Left Side: BEFORE Image (clipped cleanly with zero stretch) */}
        <div
          className="absolute inset-0 pointer-events-none select-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={pair.beforeImage}
            alt={pair.beforeAlt}
            fill
            priority={priority}
            loading={priority ? 'eager' : 'lazy'}
            draggable={false}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-[50%_28%] pointer-events-none select-none"
          />
        </div>

        {/* Subtle Top Vignette for Badge Legibility */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/55 to-transparent z-10" />

        {/* BEFORE (Left) & AFTER (Right) Labels */}
        <span className="pointer-events-none absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-black/75 border border-white/15 font-mono text-[10px] tracking-[0.18em] text-white uppercase font-semibold">
          BEFORE
        </span>
        <span className="pointer-events-none absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full bg-black/75 border border-bronze/40 font-mono text-[10px] tracking-[0.18em] text-bronze uppercase font-bold">
          AFTER
        </span>

        {/* Draggable Vertical Divider Line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-20 w-0.5 -translate-x-1/2 bg-white/90 shadow-[0_0_12px_rgba(0,0,0,0.85)]"
          style={{ left: `${position}%` }}
        />

        {/* Circular Drag Handle with Left / Right Arrows */}
        <button
          type="button"
          role="slider"
          aria-label={`Before and After comparison slider for ${pair.title}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          onPointerDown={handleHandlePointerDown}
          onKeyDown={handleKeyDown}
          style={{ left: `${position}%`, touchAction: 'none' }}
          className="absolute top-1/2 z-30 -translate-x-1/2 -translate-y-1/2 h-10 w-10 sm:h-11 sm:w-11 rounded-full bg-[#141417]/95 border border-white/40 hover:border-bronze shadow-[0_4px_20px_rgba(0,0,0,0.75)] flex items-center justify-center gap-0.5 cursor-ew-resize focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze transition-colors"
        >
          <ChevronLeft className="h-3.5 w-3.5 text-bronze shrink-0" />
          <ChevronRight className="h-3.5 w-3.5 text-bronze shrink-0" />
        </button>
      </div>

      {/* Card Footer Details */}
      <div className="p-4 sm:p-5 space-y-1.5 border-t border-white/10 bg-[#141417]">
        <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-wider">
          <span className="text-bronze font-semibold">{pair.category}</span>
          <span className="text-muted-foreground">
            {pair.pairNumber} / {String(totalPairs).padStart(2, '0')}
          </span>
        </div>
        <h3 className="font-archivo text-sm sm:text-base font-bold text-foreground tracking-wide leading-snug">
          {pair.title}
        </h3>
        <p className="font-sans text-xs text-muted-foreground leading-relaxed line-clamp-2">
          {pair.desc}
        </p>
      </div>
    </article>
  );
};
