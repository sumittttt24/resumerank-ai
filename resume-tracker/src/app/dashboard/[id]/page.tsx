'use client';

import { useState, useEffect, use } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft, Mail, Phone, User, FileText,
  CheckCircle2, XCircle,
} from 'lucide-react';
import ScoreBadge from '@/components/ScoreBadge';
import ScoreBar from '@/components/ScoreBar';
import SkillTag from '@/components/SkillTag';

interface Candidate {
  id: string;
  rank: number;
  name: string;
  email: string | null;
  phone: string | null;
  matchScore: number;
  skillsScore: number;
  experienceScore: number;
  educationScore: number;
  keywordScore: number;
  matchedSkills: string[];
  missingSkills: string[];
  skills: string[];
  resumeText: string;
  experience: string | null;
  education: string | null;
  resumeFileName: string;
  jobDescriptionId: string;
}

export default function CandidateDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const searchParams = useSearchParams();
  const jdId = searchParams.get('jdId') || '';

  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/results?jobDescriptionId=${jdId}`);
        if (!res.ok) throw new Error('Failed to load');
        const data = await res.json();
        const found = data.candidates?.find((c: Candidate) => c.id === id);
        setCandidate(found || null);
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    }
    if (jdId) load();
    else setLoading(false);
  }, [id, jdId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="h-10 w-10 border-2 border-brand-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!candidate) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="glass-card p-10 text-center max-w-md">
          <User className="h-12 w-12 text-surface-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Candidate Not Found</h2>
          <p className="text-surface-400 mb-6">This candidate could not be loaded.</p>
          <Link href="/dashboard" className="btn-primary">Back to Dashboard</Link>
        </div>
      </div>
    );
  }

  const scoreColor =
    candidate.matchScore >= 75
      ? 'text-emerald-400'
      : candidate.matchScore >= 50
      ? 'text-amber-400'
      : 'text-rose-400';

  return (
    <div className="min-h-screen relative">
      <div className="orb w-[350px] h-[350px] bg-brand-600 top-[5%] right-[-100px]" />
      <div className="orb w-[250px] h-[250px] bg-purple-600 bottom-[15%] left-[-80px]" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 py-10 sm:py-14">
        {/* Back */}
        <Link
          href={`/dashboard?jdId=${jdId}`}
          className="inline-flex items-center gap-2 text-sm text-surface-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>

        {/* Header */}
        <div className="glass-card p-6 sm:p-8 mb-6 animate-fade-in">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <ScoreBadge score={candidate.matchScore} size="lg" />
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span className="px-2.5 py-0.5 rounded-lg bg-surface-700 text-xs font-bold text-surface-300">
                  Rank #{candidate.rank}
                </span>
                <span className={`text-sm font-medium ${scoreColor}`}>
                  {candidate.matchScore}% Match
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3">{candidate.name}</h1>
              <div className="flex flex-wrap gap-4 text-sm text-surface-400">
                {candidate.email && (
                  <span className="flex items-center gap-1.5">
                    <Mail className="h-4 w-4" /> {candidate.email}
                  </span>
                )}
                {candidate.phone && (
                  <span className="flex items-center gap-1.5">
                    <Phone className="h-4 w-4" /> {candidate.phone}
                  </span>
                )}
                <span className="flex items-center gap-1.5">
                  <FileText className="h-4 w-4" /> {candidate.resumeFileName}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Score Breakdown */}
          <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '100ms', animationFillMode: 'both' }}>
            <h2 className="text-lg font-bold mb-5 flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-brand-400" />
              Score Breakdown
            </h2>
            <div className="space-y-5">
              <ScoreBar score={candidate.skillsScore} label="Skills Match" size="md" />
              <ScoreBar score={candidate.keywordScore} label="Keyword Similarity" size="md" />
              <ScoreBar score={candidate.experienceScore} label="Experience Relevance" size="md" />
              <ScoreBar score={candidate.educationScore} label="Education Alignment" size="md" />
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-6">
            {/* Matched Skills */}
            <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '200ms', animationFillMode: 'both' }}>
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                Matched Skills
                <span className="text-sm font-normal text-surface-400">({candidate.matchedSkills.length})</span>
              </h2>
              {candidate.matchedSkills.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {candidate.matchedSkills.map((skill) => (
                    <SkillTag key={skill} skill={skill} variant="matched" />
                  ))}
                </div>
              ) : (
                <p className="text-sm text-surface-500">No skills matched</p>
              )}
            </div>

            {/* Missing Skills */}
            <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '300ms', animationFillMode: 'both' }}>
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <XCircle className="h-5 w-5 text-rose-400" />
                Missing Skills
                <span className="text-sm font-normal text-surface-400">({candidate.missingSkills.length})</span>
              </h2>
              {candidate.missingSkills.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {candidate.missingSkills.map((skill) => (
                    <SkillTag key={skill} skill={skill} variant="missing" />
                  ))}
                </div>
              ) : (
                <p className="text-sm text-emerald-400">All required skills matched! 🎉</p>
              )}
            </div>
          </div>
        </div>

        {/* Resume Preview */}
        <div className="glass-card p-6 mt-6 animate-slide-up" style={{ animationDelay: '400ms', animationFillMode: 'both' }}>
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <FileText className="h-5 w-5 text-brand-400" />
            Resume Content
          </h2>
          <div className="max-h-96 overflow-y-auto rounded-xl bg-surface-900/60 p-5 border border-surface-700/30">
            <pre className="text-sm text-surface-300 whitespace-pre-wrap font-sans leading-relaxed">
              {candidate.resumeText}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
