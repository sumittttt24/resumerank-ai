'use client';

import Link from 'next/link';
import SkillTag from './SkillTag';
import ScoreBar from './ScoreBar';

interface Candidate {
  id: string;
  rank: number;
  name: string;
  matchScore: number;
  matchedSkills: string[];
  missingSkills: string[];
  skillsScore: number;
  experienceScore: number;
  educationScore: number;
  keywordScore: number;
  jobDescriptionId: string;
}

interface CandidateCardProps {
  candidate: Candidate;
  index?: number;
}

export default function CandidateCard({ candidate, index = 0 }: CandidateCardProps) {
  const {
    id,
    rank,
    name,
    matchScore,
    matchedSkills,
    missingSkills,
    jobDescriptionId,
  } = candidate;

  const rankBadgeClass =
    rank === 1
      ? 'bg-gradient-to-br from-yellow-400 to-amber-500 text-black'
      : rank === 2
      ? 'bg-gradient-to-br from-gray-300 to-gray-400 text-black'
      : rank === 3
      ? 'bg-gradient-to-br from-amber-600 to-amber-700 text-white'
      : 'bg-surface-700 text-surface-300';

  const displayedMatchedSkills = matchedSkills.slice(0, 5);
  const remainingMatched = matchedSkills.length - displayedMatchedSkills.length;

  const displayedMissingSkills = missingSkills.slice(0, 3);

  return (
    <Link
      href={`/dashboard/${id}?jdId=${jobDescriptionId}`}
      className="block animate-slide-up"
      style={{ animationDelay: `${index * 80}ms`, animationFillMode: 'both' }}
    >
      <div className="relative h-full p-5 rounded-2xl bg-surface-800/50 backdrop-blur-sm border border-surface-700/50 transition-all duration-300 hover:bg-surface-800/70 hover:border-surface-600/50 hover:shadow-glow hover:-translate-y-1 group">
        {/* Top row: rank + name + score */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            {/* Rank Badge */}
            <span
              className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-xs font-bold shrink-0 ${rankBadgeClass}`}
            >
              #{rank}
            </span>

            {/* Name */}
            <h3 className="text-lg font-bold text-white group-hover:text-brand-300 transition-colors duration-200 line-clamp-1">
              {name}
            </h3>
          </div>

          {/* Score value */}
          <span
            className={`text-2xl font-bold shrink-0 ${
              matchScore >= 75
                ? 'text-emerald-400'
                : matchScore >= 50
                ? 'text-amber-400'
                : 'text-rose-400'
            }`}
          >
            {matchScore}%
          </span>
        </div>

        {/* Score bar */}
        <div className="mb-4">
          <ScoreBar score={matchScore} size="sm" />
        </div>

        {/* Matched Skills */}
        {displayedMatchedSkills.length > 0 && (
          <div className="mb-3">
            <p className="text-xs font-medium text-surface-400 mb-1.5">Matched Skills</p>
            <div className="flex flex-wrap gap-1.5">
              {displayedMatchedSkills.map((skill) => (
                <SkillTag key={skill} skill={skill} variant="matched" />
              ))}
              {remainingMatched > 0 && (
                <span className="inline-flex items-center px-2 py-0.5 text-xs text-surface-400 bg-surface-700/50 rounded-full">
                  +{remainingMatched} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Missing Skills */}
        {displayedMissingSkills.length > 0 && (
          <div>
            <p className="text-xs font-medium text-surface-400 mb-1.5">Missing Skills</p>
            <div className="flex flex-wrap gap-1.5">
              {displayedMissingSkills.map((skill) => (
                <SkillTag key={skill} skill={skill} variant="missing" />
              ))}
            </div>
          </div>
        )}
      </div>
    </Link>
  );
}
