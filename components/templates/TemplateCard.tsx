'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Template } from '@/lib/types';

interface TemplateCardProps {
  template: Template;
  onSelect: (template: Template) => void;
}

export const TemplateCard: React.FC<TemplateCardProps> = ({ template, onSelect }) => {
  return (
    <div
      onClick={() => onSelect(template)}
      className="group relative cursor-pointer border border-border/40 bg-card overflow-hidden transition-all duration-300 hover:border-bronze hover:-translate-y-1 shadow-lg"
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-elevated">
        <Image
          src={template.image}
          alt={template.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />

        {/* Badge */}
        <div className="absolute top-3 left-3">
          <span className="eyebrow bg-background/90 backdrop-blur-md px-2.5 py-1 text-[10px] text-bronze border border-border/40">
            {template.kind}
          </span>
        </div>

        {/* Discount Badge */}
        <div className="absolute top-3 right-3 font-mono text-xs bg-bronze text-background font-bold px-2 py-0.5">
          SAVE ${(template.was - template.price).toFixed(0)}
        </div>
      </div>

      {/* Info Body */}
      <div className="p-6 space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="display text-2xl sm:text-3xl text-foreground group-hover:text-bronze transition-colors">
              {template.name}
            </h3>
            <p className="eyebrow text-[10px] text-muted-foreground mt-0.5">
              FULL SOURCE CODE + AI BUILD GUIDE
            </p>
          </div>
          <div className="text-right">
            <div className="font-doto text-xl font-bold text-foreground">
              ${template.price}
            </div>
            <div className="font-mono text-xs text-muted-foreground line-through">
              ${template.was}
            </div>
          </div>
        </div>

        <div className="flex gap-2 pt-2 border-t border-border/30">
          <button
            type="button"
            className="btn-solid !py-2.5 !px-4 text-[10px] flex-1 justify-center"
          >
            Preview Details
          </button>
          <a
            href={template.slug === 'north-blade' ? '/' : template.live}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="btn-line !py-2.5 !px-3 text-[10px] flex items-center justify-center hover:bg-elevated"
            title="Open Live Preview"
          >
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
