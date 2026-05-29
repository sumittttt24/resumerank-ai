'use client';

interface SkillTagProps {
  skill: string;
  variant: 'matched' | 'missing';
}

export default function SkillTag({ skill, variant }: SkillTagProps) {
  const styles =
    variant === 'matched'
      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
      : 'bg-rose-500/10 border-rose-500/30 text-rose-400 line-through';

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 text-xs font-medium rounded-full border transition-transform duration-200 hover:scale-105 ${styles}`}
    >
      {skill}
    </span>
  );
}
