'use client';

import { useCallback, useRef, useState } from 'react';
import { Upload, FileText } from 'lucide-react';

interface FileUploadProps {
  onFilesSelected: (files: File[]) => void;
  acceptedTypes?: string;
  maxFiles?: number;
}

export default function FileUpload({
  onFilesSelected,
  acceptedTypes = '.pdf,.doc,.docx',
  maxFiles = 10,
}: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback(
    (fileList: FileList | null) => {
      if (!fileList) return;
      const files = Array.from(fileList).slice(0, maxFiles);
      if (files.length > 0) {
        onFilesSelected(files);
      }
    },
    [onFilesSelected, maxFiles]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);
      handleFiles(e.dataTransfer.files);
    },
    [handleFiles]
  );

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(e.target.files);
    // Reset input so the same file can be selected again
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div
      onClick={handleClick}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative cursor-pointer rounded-2xl border-2 border-dashed transition-all duration-300 p-12 text-center group ${
        isDragging
          ? 'border-brand-400 bg-brand-500/10 scale-[1.02]'
          : 'border-surface-600 bg-surface-800/40 hover:border-surface-500 hover:bg-surface-800/60'
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept={acceptedTypes}
        multiple={maxFiles > 1}
        onChange={handleInputChange}
        className="hidden"
      />

      <div className="flex flex-col items-center gap-4">
        {/* Icon */}
        <div
          className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 ${
            isDragging
              ? 'bg-brand-500/20 text-brand-400'
              : 'bg-surface-700/60 text-surface-400 group-hover:bg-brand-500/10 group-hover:text-brand-400'
          }`}
        >
          <Upload className="w-8 h-8" />
        </div>

        {/* Text */}
        <div>
          <p className="text-lg font-semibold text-white mb-1">
            Drag & drop resumes here
          </p>
          <p className="text-sm text-surface-400">
            or{' '}
            <span className="text-brand-400 underline underline-offset-2">
              click to browse
            </span>
          </p>
        </div>

        {/* Accepted formats */}
        <div className="flex items-center gap-2 mt-2">
          <FileText className="w-3.5 h-3.5 text-surface-500" />
          <p className="text-xs text-surface-500">
            Accepted formats: PDF, DOC, DOCX &middot; Up to {maxFiles} files
          </p>
        </div>
      </div>

      {/* Drag overlay glow */}
      {isDragging && (
        <div className="absolute inset-0 rounded-2xl bg-brand-500/5 pointer-events-none animate-pulse-glow" />
      )}
    </div>
  );
}
