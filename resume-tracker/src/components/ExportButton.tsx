'use client';

import { useState, useRef, useEffect } from 'react';
import { Download, FileSpreadsheet, FileText } from 'lucide-react';

interface ExportButtonProps {
  jobDescriptionId: string;
}

export default function ExportButton({ jobDescriptionId }: ExportButtonProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  const handleExport = (format: 'csv' | 'xlsx') => {
    const url = `/api/export?jobDescriptionId=${encodeURIComponent(jobDescriptionId)}&format=${format}`;
    window.open(url, '_blank');
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        onClick={() => setOpen(!open)}
        className="inline-flex items-center gap-2 px-4 py-2.5 bg-surface-800/60 backdrop-blur-sm border border-surface-700/50 rounded-xl text-sm font-medium text-surface-300 hover:text-white hover:border-surface-600 hover:bg-surface-800 transition-all duration-300"
      >
        <Download className="w-4 h-4" />
        Export
      </button>

      {/* Dropdown */}
      <div
        className={`absolute right-0 mt-2 w-48 rounded-xl border border-surface-700/50 bg-surface-800/90 backdrop-blur-xl shadow-glass overflow-hidden transition-all duration-200 origin-top-right z-50 ${
          open
            ? 'opacity-100 scale-100 animate-slide-down'
            : 'opacity-0 scale-95 pointer-events-none'
        }`}
      >
        <button
          onClick={() => handleExport('csv')}
          className="w-full flex items-center gap-3 px-4 py-3 text-sm text-surface-300 hover:text-white hover:bg-white/5 transition-colors duration-200"
        >
          <FileText className="w-4 h-4 text-emerald-400" />
          Export CSV
        </button>
        <div className="mx-3 border-t border-surface-700/50" />
        <button
          onClick={() => handleExport('xlsx')}
          className="w-full flex items-center gap-3 px-4 py-3 text-sm text-surface-300 hover:text-white hover:bg-white/5 transition-colors duration-200"
        >
          <FileSpreadsheet className="w-4 h-4 text-brand-400" />
          Export Excel
        </button>
      </div>
    </div>
  );
}
