'use client';

interface ScoreBarProps {
  score: number;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function ScoreBar({ score, label, size = 'md' }: ScoreBarProps) {
  const clampedScore = Math.max(0, Math.min(100, score));

  const heightClass = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  }[size];

  const textClass = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  }[size];

  const gradientClass =
    clampedScore >= 75
      ? 'from-emerald-500 to-emerald-400'
      : clampedScore >= 50
      ? 'from-amber-500 to-amber-400'
      : 'from-rose-500 to-rose-400';

  const glowColor =
    clampedScore >= 75
      ? 'rgba(16,185,129,0.3)'
      : clampedScore >= 50
      ? 'rgba(245,158,11,0.3)'
      : 'rgba(244,63,94,0.3)';

  return (
    <div className="w-full">
      {(label || true) && (
        <div className="flex items-center justify-between mb-1.5">
          {label && (
            <span className={`${textClass} font-medium text-surface-300`}>
              {label}
            </span>
          )}
          <span className={`${textClass} font-semibold text-white ml-auto`}>
            {clampedScore}%
          </span>
        </div>
      )}
      <div className={`w-full ${heightClass} bg-surface-700 rounded-full overflow-hidden`}>
        <div
          className={`${heightClass} bg-gradient-to-r ${gradientClass} rounded-full animate-score-fill`}
          style={
            {
              '--score-width': `${clampedScore}%`,
              boxShadow: `0 0 12px ${glowColor}`,
            } as React.CSSProperties
          }
        />
      </div>
    </div>
  );
}
