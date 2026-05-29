import natural from 'natural';
import { EDUCATION_KEYWORDS, normalizeSkill } from './skills-dictionary';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface SkillsScoreResult {
  score: number;
  matched: string[];
  missing: string[];
}

export interface ScoringResult {
  /** Overall weighted score (0-100, 1 decimal). */
  score: number;
  /** Individual sub-scores. */
  subScores: {
    skills: number;
    keywords: number;
    experience: number;
    education: number;
  };
  /** Skills present in both resume and JD. */
  matchedSkills: string[];
  /** Skills required by JD but missing from resume. */
  missingSkills: string[];
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Round a number to one decimal place. */
function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

// ---------------------------------------------------------------------------
// TF-IDF cosine similarity
// ---------------------------------------------------------------------------

/**
 * Compute a TF-IDF-based cosine similarity between two text documents.
 *
 * Implementation:
 *  1. Create a `natural.TfIdf` instance and add both documents.
 *  2. Collect the union of all terms across both documents.
 *  3. Build a TF-IDF weight vector for each document.
 *  4. Compute cosine similarity from the two vectors.
 *
 * @returns A score between 0 and 100 (1 decimal).
 */
export function computeTFIDFSimilarity(text1: string, text2: string): number {
  if (!text1?.trim() || !text2?.trim()) return 0;

  const tfidf = new natural.TfIdf();
  tfidf.addDocument(text1);
  tfidf.addDocument(text2);

  // Collect all terms that appear in either document
  const termsSet = new Set<string>();

  tfidf.listTerms(0).forEach((item) => termsSet.add(item.term));
  tfidf.listTerms(1).forEach((item) => termsSet.add(item.term));

  if (termsSet.size === 0) return 0;

  const terms = Array.from(termsSet);

  // Build TF-IDF vectors
  const vec1: number[] = [];
  const vec2: number[] = [];

  for (const term of terms) {
    let w1 = 0;
    let w2 = 0;
    tfidf.tfidfs(term, (docIndex, measure) => {
      if (docIndex === 0) w1 = measure;
      if (docIndex === 1) w2 = measure;
    });
    vec1.push(w1);
    vec2.push(w2);
  }

  // Cosine similarity
  let dot = 0;
  let mag1 = 0;
  let mag2 = 0;
  for (let i = 0; i < terms.length; i++) {
    dot += vec1[i] * vec2[i];
    mag1 += vec1[i] * vec1[i];
    mag2 += vec2[i] * vec2[i];
  }

  const denom = Math.sqrt(mag1) * Math.sqrt(mag2);
  if (denom === 0) return 0;

  const similarity = dot / denom; // 0..1
  return round1(similarity * 100);
}

// ---------------------------------------------------------------------------
// Skills score
// ---------------------------------------------------------------------------

/**
 * Compute a skills overlap score.
 *
 * score = (|matched| / |jdSkills|) * 100
 */
export function computeSkillsScore(
  resumeSkills: string[],
  jdSkills: string[],
): SkillsScoreResult {
  if (!jdSkills || jdSkills.length === 0) {
    return { score: 0, matched: [], missing: [] };
  }

  const normResume = new Set(resumeSkills.map(normalizeSkill));
  const normJd = jdSkills.map(normalizeSkill);

  const matched: string[] = [];
  const missing: string[] = [];

  for (const skill of normJd) {
    if (normResume.has(skill)) {
      matched.push(skill);
    } else {
      missing.push(skill);
    }
  }

  // Deduplicate (in case JD listed duplicates)
  const uniqueMatched = [...new Set(matched)];
  const uniqueMissing = [...new Set(missing)];
  const uniqueJd = [...new Set(normJd)];

  const score =
    uniqueJd.length === 0
      ? 0
      : round1((uniqueMatched.length / uniqueJd.length) * 100);

  return { score, matched: uniqueMatched, missing: uniqueMissing };
}

// ---------------------------------------------------------------------------
// Experience score
// ---------------------------------------------------------------------------

/**
 * Keyword overlap between the experience section and the JD content.
 *
 * Tokenises both into unique words (≥3 chars), then:
 *   score = (|intersection| / |jdTokens|) * 100
 */
export function computeExperienceScore(
  experience: string,
  jdContent: string,
): number {
  if (!experience?.trim() || !jdContent?.trim()) return 0;

  const tokenize = (text: string): Set<string> => {
    return new Set(
      text
        .toLowerCase()
        .split(/[^a-z0-9#+.]+/)
        .filter((t) => t.length >= 3),
    );
  };

  const expTokens = tokenize(experience);
  const jdTokens = tokenize(jdContent);

  if (jdTokens.size === 0) return 0;

  let overlap = 0;
  for (const token of jdTokens) {
    if (expTokens.has(token)) overlap++;
  }

  return round1((overlap / jdTokens.size) * 100);
}

// ---------------------------------------------------------------------------
// Education score
// ---------------------------------------------------------------------------

/**
 * Check for education keyword matches between the education section and the JD.
 *
 * Scores based on what fraction of JD education keywords appear in the resume.
 */
export function computeEducationScore(
  education: string,
  jdContent: string,
): number {
  if (!education?.trim() || !jdContent?.trim()) return 0;

  const lowerEdu = education.toLowerCase();
  const lowerJd = jdContent.toLowerCase();

  // Find education keywords present in the JD
  const jdEduKeywords: string[] = [];
  for (const kw of EDUCATION_KEYWORDS) {
    if (lowerJd.includes(kw)) {
      jdEduKeywords.push(kw);
    }
  }

  if (jdEduKeywords.length === 0) {
    // JD has no specific education requirements – give full marks if any education exists
    return education.trim().length > 0 ? 100 : 0;
  }

  let matched = 0;
  for (const kw of jdEduKeywords) {
    if (lowerEdu.includes(kw)) {
      matched++;
    }
  }

  return round1((matched / jdEduKeywords.length) * 100);
}

// ---------------------------------------------------------------------------
// Composite match score
// ---------------------------------------------------------------------------

/** Weight configuration */
const WEIGHTS = {
  skills: 0.4,
  keywords: 0.3,
  experience: 0.15,
  education: 0.15,
} as const;

/**
 * Compute the final weighted match score between a resume and a job description.
 *
 * Weights: skills 40 %, keywords (TF-IDF) 30 %, experience 15 %, education 15 %.
 */
export function computeMatchScore(
  resume: {
    skills: string[];
    resumeText: string;
    experience: string;
    education: string;
  },
  jd: {
    skills: string[];
    content: string;
  },
): ScoringResult {
  const skillsResult = computeSkillsScore(resume.skills, jd.skills);
  const keywordsScore = computeTFIDFSimilarity(resume.resumeText, jd.content);
  const experienceScore = computeExperienceScore(resume.experience, jd.content);
  const educationScore = computeEducationScore(resume.education, jd.content);

  const overall =
    skillsResult.score * WEIGHTS.skills +
    keywordsScore * WEIGHTS.keywords +
    experienceScore * WEIGHTS.experience +
    educationScore * WEIGHTS.education;

  return {
    score: round1(overall),
    subScores: {
      skills: skillsResult.score,
      keywords: keywordsScore,
      experience: experienceScore,
      education: educationScore,
    },
    matchedSkills: skillsResult.matched,
    missingSkills: skillsResult.missing,
  };
}
