'use client';

import { useEffect, useState } from 'react';

interface ScoreBadgeProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
}

export default function ScoreBadge({ score, size = 'md' }: ScoreBadgeProps) {
  const [mounted, setMounted] = useState(false);
  const clampedScore = Math.max(0, Math.min(100, score));

  useEffect(() => {
    // Trigger animation after mount
    const timer = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const dimensions = {
    sm: { container: 64, radius: 26, stroke: 4, fontSize: 'text-sm' },
    md: { container: 88, radius: 36, stroke: 5, fontSize: 'text-xl' },
    lg: { container: 120, radius: 50, stroke: 6, fontSize: 'text-3xl' },
  }[size];

  const circumference = 2 * Math.PI * dimensions.radius;
  const offset = circumference - (clampedScore / 100) * circumference;

  const color =
    clampedScore >= 75
      ? { stroke: '#10b981', glow: 'rgba(16,185,129,0.3)', text: 'text-emerald-400' }
      : clampedScore >= 50
      ? { stroke: '#f59e0b', glow: 'rgba(245,158,11,0.3)', text: 'text-amber-400' }
      : { stroke: '#f43f5e', glow: 'rgba(244,63,94,0.3)', text: 'text-rose-400' };

  const center = dimensions.container / 2;

  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{
        width: dimensions.container,
        height: dimensions.container,
        filter: `drop-shadow(0 0 8px ${color.glow})`,
      }}
    >
      <svg
        width={dimensions.container}
        height={dimensions.container}
        className="-rotate-90"
      >
        {/* Background track */}
        <circle
          cx={center}
          cy={center}
          r={dimensions.radius}
          fill="none"
          stroke="rgb(51, 65, 85)"
          strokeWidth={dimensions.stroke}
        />
        {/* Animated fill ring */}
        <circle
          cx={center}
          cy={center}
          r={dimensions.radius}
          fill="none"
          stroke={color.stroke}
          strokeWidth={dimensions.stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={mounted ? offset : circumference}
          className="transition-[stroke-dashoffset] duration-1000 ease-out"
        />
      </svg>
      <span
        className={`absolute ${dimensions.fontSize} font-bold ${color.text}`}
      >
        {clampedScore}
      </span>
    </div>
  );
}
