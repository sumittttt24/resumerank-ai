import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { parsePDF } from '@/lib/parsers/pdf-parser';
import { parseDOCX } from '@/lib/parsers/docx-parser';
import { parseResume } from '@/lib/parsers/resume-parser';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import crypto from 'crypto';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const files = formData.getAll('files') as File[];
    const jobDescriptionId = formData.get('jobDescriptionId') as string;

    if (!jobDescriptionId) {
      return NextResponse.json({ error: 'jobDescriptionId is required' }, { status: 400 });
    }

    if (!files || files.length === 0) {
      return NextResponse.json({ error: 'At least one file is required' }, { status: 400 });
    }

    // Ensure the job description exists
    const jd = await prisma.jobDescription.findUnique({
      where: { id: jobDescriptionId },
    });

    if (!jd) {
      return NextResponse.json({ error: 'Job description not found' }, { status: 404 });
    }

    // Ensure upload directory exists
    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    await mkdir(uploadDir, { recursive: true });

    const candidates = [];

    for (const file of files) {
      const buffer = Buffer.from(await file.arrayBuffer());
      const fileName = file.name.toLowerCase();

      // Parse text from the file
      let resumeText = '';
      if (fileName.endsWith('.pdf')) {
        resumeText = await parsePDF(buffer);
      } else if (fileName.endsWith('.docx') || fileName.endsWith('.doc')) {
        resumeText = await parseDOCX(buffer);
      } else {
        resumeText = buffer.toString('utf-8');
      }

      // Extract structured data from resume text
      const parsed = parseResume(resumeText);

      // Save file to disk
      const uniqueId = crypto.randomUUID();
      const savedFileName = `${uniqueId}-${file.name}`;
      const filePath = path.join(uploadDir, savedFileName);
      await writeFile(filePath, buffer);

      // Create candidate record in the database
      const candidate = await prisma.candidate.create({
        data: {
          name: parsed.name || 'Unknown Candidate',
          email: parsed.email || null,
          phone: parsed.phone || null,
          skills: JSON.stringify(parsed.skills || []),
          experience: parsed.experience || null,
          education: parsed.education || null,
          resumeText,
          resumeFileName: file.name,
          resumeFilePath: `/uploads/${savedFileName}`,
          jobDescriptionId,
        },
      });

      candidates.push({
        ...candidate,
        skills: parsed.skills || [],
      });
    }

    return NextResponse.json(candidates);
  } catch (error) {
    console.error('Resume upload error:', error);
    return NextResponse.json({ error: 'Failed to upload resumes' }, { status: 500 });
  }
}
