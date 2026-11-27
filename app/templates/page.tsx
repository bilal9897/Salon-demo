'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { TMV_TEMPLATES } from '@/lib/data';
import { Template } from '@/lib/types';
import { TemplateCard } from '@/components/templates/TemplateCard';
import { TemplateDrawer } from '@/components/templates/TemplateDrawer';
import { ArrowLeft, Sparkles, Filter } from 'lucide-react';

function TemplatesContent() {
  const searchParams = useSearchParams();
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'scroll' | '3d'>('all');

  // Listen for ?p=north-blade query parameter!
  useEffect(() => {
    const pParam = searchParams.get('p');
    if (pParam) {
      const match = TMV_TEMPLATES.find(t => t.slug === pParam);
      if (match) {
        setSelectedTemplate(match);
      }
    }
  }, [searchParams]);

  const filteredTemplates = TMV_TEMPLATES.filter(t => {
    if (activeFilter === 'scroll') return t.kind.toLowerCase().includes('scroll');
    if (activeFilter === '3d') return t.kind.toLowerCase().includes('3d');
    return true;
  });

  return (
    <div className="min-h-screen bg-background text-foreground px-4 sm:px-8 md:px-16 py-12 md:py-20 font-sans">
      <div className="mx-auto max-w-7xl space-y-12">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between border-b border-border/40 pb-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to North &amp; Blade Live Site</span>
          </Link>
          <div className="eyebrow text-bronze text-xs">
            TMV DESIGNS CATALOG
          </div>
        </div>

        {/* Page Hero */}
        <div className="space-y-4 max-w-3xl">
          <span className="eyebrow text-bronze">CINEMATIC TEMPLATES + SOURCE CODE</span>
          <h1 className="display text-5xl sm:text-7xl md:text-8xl text-foreground">
            Finished websites.<br />
            <span className="text-muted-foreground">Full source code.</span>
          </h1>
          <p className="font-sans text-base sm:text-lg text-muted-foreground leading-relaxed pt-2">
            Explore 8 finished scroll-animated websites with complete code, step-by-step AI build guides, and prompt libraries. Use in Next.js, Lovable, Cursor, or any builder.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 border-b border-border/30 pb-4">
          <Filter className="h-4 w-4 text-muted-foreground mr-2" />
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-4 py-2 text-xs font-mono uppercase tracking-wider transition-all ${
              activeFilter === 'all'
                ? 'border border-bronze bg-elevated text-foreground font-bold'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            All Templates ({TMV_TEMPLATES.length})
          </button>
          <button
            onClick={() => setActiveFilter('scroll')}
            className={`px-4 py-2 text-xs font-mono uppercase tracking-wider transition-all ${
              activeFilter === 'scroll'
                ? 'border border-bronze bg-elevated text-foreground font-bold'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Scroll Video / Film
          </button>
          <button
            onClick={() => setActiveFilter('3d')}
            className={`px-4 py-2 text-xs font-mono uppercase tracking-wider transition-all ${
              activeFilter === '3d'
                ? 'border border-bronze bg-elevated text-foreground font-bold'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            3D Showroom / Can
          </button>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTemplates.map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
              onSelect={(tpl) => setSelectedTemplate(tpl)}
            />
          ))}
        </div>

        {/* Footer info */}
        <div className="border-t border-border/30 pt-12 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-muted-foreground">
          <div>© {new Date().getFullYear()} TMV DESIGNS • REVERSE ENGINEERED RECREATION</div>
          <div>PARAMETER DETECTED: p={searchParams.get('p') || 'none'}</div>
        </div>
      </div>

      {/* Slide-over Drawer for Selected Template */}
      <TemplateDrawer
        template={selectedTemplate}
        onClose={() => setSelectedTemplate(null)}
      />
    </div>
  );
}

export default function TemplatesPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center font-mono">Loading templates...</div>}>
      <TemplatesContent />
    </Suspense>
  );
}
