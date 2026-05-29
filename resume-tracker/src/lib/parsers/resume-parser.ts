import { extractSkillsFromText } from '@/lib/scoring/skills-dictionary';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface ResumeData {
  name: string;
  email: string | null;
  phone: string | null;
  skills: string[];
  experience: string;
  education: string;
}

// ---------------------------------------------------------------------------
// Section header patterns (case-insensitive)
// ---------------------------------------------------------------------------

const SECTION_HEADERS = [
  'experience', 'work experience', 'work history', 'professional experience',
  'employment history', 'employment', 'career history',
  'education', 'academic background', 'academic history', 'qualifications',
  'skills', 'technical skills', 'core competencies', 'competencies',
  'projects', 'personal projects', 'key projects',
  'certifications', 'certificates', 'licenses',
  'summary', 'professional summary', 'objective', 'career objective', 'profile',
  'awards', 'honors', 'achievements',
  'publications', 'references', 'interests', 'hobbies',
  'volunteer', 'volunteer experience', 'activities',
];

const SECTION_HEADER_SET = new Set(SECTION_HEADERS.map((h) => h.toLowerCase()));

/**
 * Build a regex that matches any known section header at the start of a line.
 * Headers can be followed by optional colon / dash and are case-insensitive.
 */
function buildSectionRegex(): RegExp {
  const escaped = SECTION_HEADERS.map((h) =>
    h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
  );
  return new RegExp(
    `^\\s*(${escaped.join('|')})\\s*[:\\-]?\\s*$`,
    'im',
  );
}

const SECTION_RE = buildSectionRegex();

// ---------------------------------------------------------------------------
// Extractors
// ---------------------------------------------------------------------------

/**
 * Heuristic name extraction:
 *  - Take the first few non-empty lines.
 *  - Return the first line that looks like a person name:
 *    2-4 words, each starting with an uppercase letter, and NOT a known section header.
 */
export function extractName(text: string): string {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const candidates = lines.slice(0, 8); // look in top 8 lines

  for (const line of candidates) {
    // Skip lines that are section headers
    if (SECTION_HEADER_SET.has(line.toLowerCase())) continue;
    // Skip lines that look like an email or phone
    if (/@/.test(line) || /\d{3}[\s.-]?\d{3}[\s.-]?\d{4}/.test(line)) continue;
    // Skip lines that are too long (likely a summary sentence)
    if (line.length > 60) continue;
    // Skip lines with URLs
    if (/https?:\/\//.test(line)) continue;

    // Check for 2-4 capitalized words (allows for hyphens, apostrophes)
    const namePattern = /^[A-Z][a-zA-Z'-]+(?:\s+[A-Z][a-zA-Z'-]+){1,3}$/;
    if (namePattern.test(line)) {
      return line;
    }
  }

  // Fallback: return first non-empty line
  return candidates[0] ?? 'Unknown';
}

/**
 * Extract the first email address found in the text.
 */
export function extractEmail(text: string): string | null {
  const match = text.match(
    /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/,
  );
  return match ? match[0] : null;
}

/**
 * Extract the first phone number found in the text.
 * Supports formats like: (123) 456-7890, 123-456-7890, +1 123 456 7890, etc.
 */
export function extractPhone(text: string): string | null {
  const match = text.match(
    /(?:\+?\d{1,3}[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/,
  );
  return match ? match[0].trim() : null;
}

// ---------------------------------------------------------------------------
// Section extraction helpers
// ---------------------------------------------------------------------------

/**
 * Extract the text content under a specific set of section headers.
 * Returns the combined text from all matching sections.
 */
function extractSection(text: string, sectionNames: string[]): string {
  const lines = text.split(/\r?\n/);
  const sectionSet = new Set(sectionNames.map((s) => s.toLowerCase()));
  const chunks: string[] = [];
  let capturing = false;

  for (const line of lines) {
    const trimmed = line.trim();
    const lower = trimmed.toLowerCase().replace(/[:\-–—]+\s*$/, '').trim();

    // Check if this line is a section header
    if (SECTION_HEADER_SET.has(lower)) {
      if (sectionSet.has(lower)) {
        capturing = true;
        continue; // skip the header line itself
      } else {
        // Different section header → stop capturing
        capturing = false;
        continue;
      }
    }

    if (capturing && trimmed.length > 0) {
      chunks.push(trimmed);
    }
  }

  return chunks.join('\n');
}

/**
 * Extract text from Experience / Work History sections.
 */
export function extractExperience(text: string): string {
  return extractSection(text, [
    'experience',
    'work experience',
    'work history',
    'professional experience',
    'employment history',
    'employment',
    'career history',
  ]);
}

/**
 * Extract text from Education sections.
 */
export function extractEducation(text: string): string {
  return extractSection(text, [
    'education',
    'academic background',
    'academic history',
    'qualifications',
  ]);
}

// ---------------------------------------------------------------------------
// Main parser
// ---------------------------------------------------------------------------

/**
 * Parse raw resume text into structured data.
 */
export function parseResume(text: string): ResumeData {
  const name = extractName(text);
  const email = extractEmail(text);
  const phone = extractPhone(text);
  const skills = extractSkillsFromText(text);
  const experience = extractExperience(text);
  const education = extractEducation(text);

  return {
    name,
    email,
    phone,
    skills,
    experience,
    education,
  };
}
