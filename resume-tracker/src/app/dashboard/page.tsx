'use client';

import { Suspense, useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import { Users, TrendingUp, Award, BarChart3, AlertCircle } from 'lucide-react';
import CandidateCard from '@/components/CandidateCard';
import SearchBar from '@/components/SearchBar';
import ExportButton from '@/components/ExportButton';
import LoadingSkeleton from '@/components/LoadingSkeleton';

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
  jobDescriptionId: string;
}

interface ResultsData {
  candidates: Candidate[];
  jobDescription: {
    id: string;
    title: string;
    content: string;
    skills: string[];
  };
}

function DashboardContent() {
  const searchParams = useSearchParams();
  const jdId = searchParams.get('jdId');

  const [data, setData] = useState<ResultsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('rank');

  const fetchResults = useCallback(async () => {
    if (!jdId) {
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const params = new URLSearchParams({ jobDescriptionId: jdId, sortBy });
      if (search) params.set('search', search);

      const res = await fetch(`/api/results?${params}`);
      if (!res.ok) throw new Error('Failed to fetch results');
      const result = await res.json();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load results');
    } finally {
      setLoading(false);
    }
  }, [jdId, sortBy, search]);

  useEffect(() => {
    fetchResults();
  }, [fetchResults]);

  // Debounced search
  const [searchInput, setSearchInput] = useState('');
  useEffect(() => {
    const timer = setTimeout(() => setSearch(searchInput), 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const candidates = data?.candidates || [];
  const jd = data?.jobDescription;

  const avgScore = candidates.length
    ? Math.round(candidates.reduce((sum, c) => sum + c.matchScore, 0) / candidates.length)
    : 0;
  const topScore = candidates.length ? Math.max(...candidates.map((c) => c.matchScore)) : 0;

  if (!jdId) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="glass-card p-10 text-center max-w-md">
          <BarChart3 className="h-12 w-12 text-surface-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">No Analysis Selected</h2>
          <p className="text-surface-400 mb-6">
            Upload resumes and a job description to see candidate rankings here.
          </p>
          <a href="/upload" className="btn-primary inline-flex items-center gap-2">
            Start Screening
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      <div className="orb w-[400px] h-[400px] bg-brand-600 top-[5%] left-[-150px]" />
      <div className="orb w-[300px] h-[300px] bg-purple-600 bottom-[10%] right-[-100px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:py-14">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">
            <span className="gradient-text">Results Dashboard</span>
          </h1>
          {jd && <p className="text-surface-400 text-lg">{jd.title}</p>}
        </div>

        {/* Stats */}
        {!loading && candidates.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8 animate-fade-in">
            <div className="glass-card p-4">
              <div className="flex items-center gap-2 text-surface-400 mb-1">
                <Users className="h-4 w-4" />
                <span className="text-xs uppercase tracking-wider">Candidates</span>
              </div>
              <p className="text-2xl font-bold text-white">{candidates.length}</p>
            </div>
            <div className="glass-card p-4">
              <div className="flex items-center gap-2 text-surface-400 mb-1">
                <BarChart3 className="h-4 w-4" />
                <span className="text-xs uppercase tracking-wider">Avg Score</span>
              </div>
              <p className="text-2xl font-bold text-amber-400">{avgScore}%</p>
            </div>
            <div className="glass-card p-4">
              <div className="flex items-center gap-2 text-surface-400 mb-1">
                <Award className="h-4 w-4" />
                <span className="text-xs uppercase tracking-wider">Top Score</span>
              </div>
              <p className="text-2xl font-bold text-emerald-400">{topScore}%</p>
            </div>
            <div className="glass-card p-4">
              <div className="flex items-center gap-2 text-surface-400 mb-1">
                <TrendingUp className="h-4 w-4" />
                <span className="text-xs uppercase tracking-wider">JD Skills</span>
              </div>
              <p className="text-2xl font-bold text-brand-400">{jd?.skills?.length || 0}</p>
            </div>
          </div>
        )}

        {/* Controls */}
        {!loading && candidates.length > 0 && (
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6 animate-fade-in">
            <div className="flex-1 w-full sm:w-auto">
              <SearchBar
                value={searchInput}
                onChange={setSearchInput}
                placeholder="Search candidates..."
              />
            </div>
            <div className="flex items-center gap-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="input-field !w-auto !py-2 !px-3 text-sm"
              >
                <option value="rank">Sort by Rank</option>
                <option value="matchScore">Sort by Score</option>
                <option value="name">Sort by Name</option>
              </select>
              <ExportButton jobDescriptionId={jdId} />
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="flex items-start gap-3 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 mb-6">
            <AlertCircle className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
            <p className="text-sm text-rose-300">{error}</p>
          </div>
        )}

        {/* Loading */}
        {loading && <LoadingSkeleton count={6} />}

        {/* Candidate Grid */}
        {!loading && candidates.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {candidates.map((candidate, index) => (
              <CandidateCard key={candidate.id} candidate={candidate} index={index} />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && candidates.length === 0 && !error && (
          <div className="glass-card p-10 text-center">
            <Users className="h-12 w-12 text-surface-500 mx-auto mb-4" />
            <h3 className="text-lg font-bold mb-2">No Candidates Found</h3>
            <p className="text-surface-400">
              {search ? 'No candidates match your search. Try a different query.' : 'No candidates have been analyzed yet.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<LoadingSkeleton count={6} />}>
      <DashboardContent />
    </Suspense>
  );
}
