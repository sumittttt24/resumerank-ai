import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const jobDescriptionId = searchParams.get('jobDescriptionId');
    const search = searchParams.get('search') || '';
    const sortBy = searchParams.get('sortBy') || 'rank';
    const sortOrder = (searchParams.get('sortOrder') || 'asc') as 'asc' | 'desc';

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

    // Build the where clause
    const where: Record<string, unknown> = { jobDescriptionId };

    if (search.trim()) {
      where.name = { contains: search };
    }

    // Build the orderBy clause
    const validSortFields = [
      'rank', 'name', 'matchScore', 'skillsScore',
      'experienceScore', 'educationScore', 'keywordScore', 'createdAt',
    ];
    const sortField = validSortFields.includes(sortBy) ? sortBy : 'rank';

    // Fetch candidates
    const candidates = await prisma.candidate.findMany({
      where,
      orderBy: { [sortField]: sortOrder },
    });

    // Parse JSON fields before returning
    const parsedCandidates = candidates.map(candidate => ({
      ...candidate,
      skills: JSON.parse(candidate.skills),
      matchedSkills: JSON.parse(candidate.matchedSkills),
      missingSkills: JSON.parse(candidate.missingSkills),
    }));

    return NextResponse.json({
      jobDescription: {
        ...jd,
        skills: JSON.parse(jd.skills),
      },
      candidates: parsedCandidates,
    });
  } catch (error) {
    console.error('Results fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch results' }, { status: 500 });
  }
}
