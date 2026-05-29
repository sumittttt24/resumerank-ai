import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { extractSkillsFromText } from '@/lib/scoring/skills-dictionary';
import { parsePDF } from '@/lib/parsers/pdf-parser';
import { parseDOCX } from '@/lib/parsers/docx-parser';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const title = formData.get('title') as string || 'Untitled Position';
    let content = formData.get('content') as string || '';
    const file = formData.get('file') as File | null;

    if (file) {
      const buffer = Buffer.from(await file.arrayBuffer());
      const fileName = file.name.toLowerCase();
      if (fileName.endsWith('.pdf')) {
        content = await parsePDF(buffer);
      } else if (fileName.endsWith('.docx') || fileName.endsWith('.doc')) {
        content = await parseDOCX(buffer);
      } else {
        content = buffer.toString('utf-8');
      }
    }

    if (!content.trim()) {
      return NextResponse.json({ error: 'Job description content is required' }, { status: 400 });
    }

    const skills = extractSkillsFromText(content);
    const jd = await prisma.jobDescription.create({
      data: { title, content, skills: JSON.stringify(skills) },
    });

    return NextResponse.json({ ...jd, skills });
  } catch (error) {
    console.error('JD creation error:', error);
    return NextResponse.json({ error: 'Failed to create job description' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const jds = await prisma.jobDescription.findMany({
      orderBy: { createdAt: 'desc' },
      include: { _count: { select: { candidates: true } } },
    });
    return NextResponse.json(jds.map(jd => ({ ...jd, skills: JSON.parse(jd.skills) })));
  } catch (error) {
    console.error('JD fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch job descriptions' }, { status: 500 });
  }
}
