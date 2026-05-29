import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { computeMatchScore } from '@/lib/scoring/scoring-engine';

export async function POST(req: NextRequest) {
  try {
    const { jobDescriptionId } = await req.json();

    if (!jobDescriptionId) {
      return NextResponse.json({ error: 'jobDescriptionId is required' }, { status: 400 });
    }

    // Fetch the job description
    const jd = await prisma.jobDescription.findUnique({
      where: { id: jobDescriptionId },
    });

    if (!jd) {
      return NextResponse.json({ error: 'Job description not found' }, { status: 404 });
    }

    // Fetch all candidates for this JD
    const candidates = await prisma.candidate.findMany({
      where: { jobDescriptionId },
    });

    if (candidates.length === 0) {
      return NextResponse.json({ error: 'No candidates found for this job description' }, { status: 404 });
    }

    const jdData = {
      content: jd.content,
      skills: JSON.parse(jd.skills),
    };

    // Score each candidate
    const scoredCandidates = [];
    for (const candidate of candidates) {
      const candidateData = {
        resumeText: candidate.resumeText,
        skills: JSON.parse(candidate.skills),
        experience: candidate.experience || '',
        education: candidate.education || '',
      };

      const scores = computeMatchScore(candidateData, jdData);

      // Update candidate record with scores
      const updated = await prisma.candidate.update({
        where: { id: candidate.id },
        data: {
          matchScore: scores.score,
          skillsScore: scores.subScores.skills,
          experienceScore: scores.subScores.experience,
          educationScore: scores.subScores.education,
          keywordScore: scores.subScores.keywords,
          matchedSkills: JSON.stringify(scores.matchedSkills),
          missingSkills: JSON.stringify(scores.missingSkills),
        },
      });

      scoredCandidates.push(updated);
    }

    // Rank candidates by matchScore descending
    scoredCandidates.sort((a, b) => b.matchScore - a.matchScore);

    // Update rank field for each candidate
    const rankedCandidates = [];
    for (let i = 0; i < scoredCandidates.length; i++) {
      const ranked = await prisma.candidate.update({
        where: { id: scoredCandidates[i].id },
        data: { rank: i + 1 },
      });

      rankedCandidates.push({
        ...ranked,
        skills: JSON.parse(ranked.skills),
        matchedSkills: JSON.parse(ranked.matchedSkills),
        missingSkills: JSON.parse(ranked.missingSkills),
      });
    }

    return NextResponse.json(rankedCandidates);
  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json({ error: 'Failed to analyze candidates' }, { status: 500 });
  }
}
