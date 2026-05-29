import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import * as XLSX from 'xlsx';

export const dynamic = 'force-dynamic';
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const jobDescriptionId = searchParams.get('jobDescriptionId');
    const format = searchParams.get('format') || 'csv';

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

    // Fetch all candidates ordered by rank
    const candidates = await prisma.candidate.findMany({
      where: { jobDescriptionId },
      orderBy: { rank: 'asc' },
    });

    // Build workbook data
    const rows = candidates.map(candidate => ({
      'Rank': candidate.rank,
      'Name': candidate.name,
      'Email': candidate.email || '',
      'Phone': candidate.phone || '',
      'Match Score': candidate.matchScore,
      'Skills Score': candidate.skillsScore,
      'Experience Score': candidate.experienceScore,
      'Education Score': candidate.educationScore,
      'Keyword Score': candidate.keywordScore,
      'Matched Skills': JSON.parse(candidate.matchedSkills).join(', '),
      'Missing Skills': JSON.parse(candidate.missingSkills).join(', '),
    }));

    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Candidates');

    // Sanitize the JD title for the filename
    const safeTitle = jd.title.replace(/[^a-zA-Z0-9-_ ]/g, '').replace(/\s+/g, '_');

    if (format === 'xlsx') {
      const buffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });

      return new NextResponse(buffer, {
        status: 200,
        headers: {
          'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          'Content-Disposition': `attachment; filename="${safeTitle}_results.xlsx"`,
        },
      });
    } else {
      // Default to CSV
      const csv = XLSX.utils.sheet_to_csv(worksheet);

      return new NextResponse(csv, {
        status: 200,
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': `attachment; filename="${safeTitle}_results.csv"`,
        },
      });
    }
  } catch (error) {
    console.error('Export error:', error);
    return NextResponse.json({ error: 'Failed to export results' }, { status: 500 });
  }
}
