// ---------------------------------------------------------------------------
// Skills Dictionary – canonical skill sets, synonyms, and extraction helpers
// ---------------------------------------------------------------------------

/** Common technical skills (lower-cased canonical forms). */
export const TECH_SKILLS: Set<string> = new Set([
  // --- Programming Languages ---
  'javascript', 'typescript', 'python', 'java', 'c', 'c++', 'c#', 'go',
  'rust', 'ruby', 'php', 'swift', 'kotlin', 'scala', 'perl', 'r',
  'matlab', 'lua', 'dart', 'elixir', 'haskell', 'clojure', 'groovy',
  'objective-c', 'assembly', 'fortran', 'cobol', 'vba', 'shell',
  'bash', 'powershell', 'sql', 'plsql', 'tsql',

  // --- Frontend Frameworks & Libraries ---
  'react', 'angular', 'vue', 'vue.js', 'svelte', 'next.js', 'nuxt.js',
  'gatsby', 'remix', 'astro', 'ember.js', 'backbone.js', 'jquery',
  'htmx', 'alpine.js', 'lit', 'solid.js', 'preact',

  // --- CSS / UI ---
  'css', 'sass', 'less', 'tailwind css', 'bootstrap', 'material ui',
  'chakra ui', 'styled-components', 'css modules', 'ant design',

  // --- Backend Frameworks ---
  'node.js', 'express', 'express.js', 'nestjs', 'fastify', 'koa',
  'django', 'flask', 'fastapi', 'spring', 'spring boot',
  'ruby on rails', 'laravel', 'symfony', 'asp.net', '.net', '.net core',
  'gin', 'fiber', 'actix', 'phoenix',

  // --- Databases ---
  'postgresql', 'mysql', 'sqlite', 'mariadb', 'oracle', 'sql server',
  'mongodb', 'redis', 'cassandra', 'dynamodb', 'couchdb', 'neo4j',
  'elasticsearch', 'opensearch', 'firebase', 'supabase', 'cockroachdb',
  'influxdb', 'timescaledb', 'prisma', 'sequelize', 'typeorm',
  'drizzle', 'mongoose',

  // --- Cloud Platforms & Services ---
  'aws', 'azure', 'gcp', 'google cloud', 'heroku', 'vercel', 'netlify',
  'digitalocean', 'linode', 'cloudflare',
  'ec2', 's3', 'lambda', 'rds', 'sqs', 'sns', 'cloudfront',
  'api gateway', 'iam', 'cloudwatch', 'ecs', 'eks', 'fargate',

  // --- DevOps & CI/CD ---
  'docker', 'kubernetes', 'terraform', 'ansible', 'puppet', 'chef',
  'jenkins', 'github actions', 'gitlab ci', 'circleci', 'travis ci',
  'argo cd', 'helm', 'vagrant', 'packer', 'pulumi',

  // --- Version Control ---
  'git', 'github', 'gitlab', 'bitbucket', 'svn',

  // --- Testing ---
  'jest', 'mocha', 'chai', 'cypress', 'playwright', 'selenium',
  'puppeteer', 'vitest', 'testing library', 'junit', 'pytest',
  'rspec', 'enzyme', 'supertest', 'storybook',

  // --- Data / ML / AI ---
  'machine learning', 'deep learning', 'artificial intelligence',
  'natural language processing', 'computer vision', 'tensorflow',
  'pytorch', 'keras', 'scikit-learn', 'pandas', 'numpy', 'scipy',
  'matplotlib', 'seaborn', 'jupyter', 'spark', 'hadoop', 'airflow',
  'mlflow', 'dbt', 'snowflake', 'databricks', 'tableau', 'power bi',
  'looker', 'data modeling', 'etl', 'data warehousing', 'data pipeline',
  'hugging face', 'langchain', 'openai', 'llm',

  // --- Mobile ---
  'react native', 'flutter', 'ionic', 'xamarin', 'swiftui',
  'jetpack compose', 'android', 'ios',

  // --- APIs & Protocols ---
  'rest', 'graphql', 'grpc', 'websocket', 'soap', 'oauth',
  'jwt', 'openapi', 'swagger',

  // --- Messaging & Streaming ---
  'kafka', 'rabbitmq', 'nats', 'zeromq', 'mqtt',

  // --- Monitoring & Observability ---
  'prometheus', 'grafana', 'datadog', 'new relic', 'sentry',
  'splunk', 'elk stack', 'jaeger', 'opentelemetry',

  // --- Security ---
  'owasp', 'penetration testing', 'encryption', 'ssl', 'tls',
  'sso', 'saml', 'ldap', 'vault',

  // --- Other ---
  'linux', 'unix', 'nginx', 'apache', 'iis',
  'webpack', 'vite', 'rollup', 'esbuild', 'babel', 'turbopack',
  'figma', 'sketch', 'adobe xd',
  'jira', 'confluence', 'trello', 'asana', 'notion',
  'agile', 'scrum', 'kanban', 'ci/cd', 'microservices',
  'serverless', 'event-driven architecture', 'domain-driven design',
  'design patterns', 'data structures', 'algorithms',
  'system design', 'distributed systems',
]);

/** Soft / interpersonal skills (lower-cased canonical forms). */
export const SOFT_SKILLS: Set<string> = new Set([
  'leadership', 'communication', 'teamwork', 'collaboration',
  'problem solving', 'critical thinking', 'analytical thinking',
  'creativity', 'adaptability', 'flexibility', 'time management',
  'project management', 'conflict resolution', 'negotiation',
  'decision making', 'emotional intelligence', 'mentoring',
  'coaching', 'presentation skills', 'public speaking',
  'written communication', 'interpersonal skills', 'empathy',
  'attention to detail', 'self-motivation', 'work ethic',
  'strategic thinking', 'stakeholder management', 'customer focus',
  'cross-functional collaboration', 'multitasking', 'delegation',
  'active listening', 'cultural awareness', 'organization',
]);

/**
 * Maps abbreviations and alternate spellings to their canonical skill name.
 * All keys and values are lower-cased.
 */
export const SKILL_SYNONYMS: Map<string, string> = new Map([
  // --- Language abbreviations ---
  ['js', 'javascript'],
  ['ts', 'typescript'],
  ['py', 'python'],
  ['rb', 'ruby'],
  ['cs', 'c#'],
  ['cpp', 'c++'],
  ['golang', 'go'],
  ['objective c', 'objective-c'],
  ['obj-c', 'objective-c'],

  // --- Framework / library aliases ---
  ['react.js', 'react'],
  ['reactjs', 'react'],
  ['angular.js', 'angular'],
  ['angularjs', 'angular'],
  ['vuejs', 'vue'],
  ['vue js', 'vue'],
  ['nextjs', 'next.js'],
  ['next js', 'next.js'],
  ['nuxtjs', 'nuxt.js'],
  ['nuxt js', 'nuxt.js'],
  ['expressjs', 'express.js'],
  ['express js', 'express.js'],
  ['nestjs', 'nestjs'],
  ['rails', 'ruby on rails'],
  ['ror', 'ruby on rails'],
  ['spring-boot', 'spring boot'],
  ['springboot', 'spring boot'],
  ['dotnet', '.net'],
  ['dot net', '.net'],
  ['aspnet', 'asp.net'],
  ['asp net', 'asp.net'],

  // --- Database aliases ---
  ['postgres', 'postgresql'],
  ['pg', 'postgresql'],
  ['mongo', 'mongodb'],
  ['dynamodb', 'dynamodb'],
  ['dynamo', 'dynamodb'],
  ['mssql', 'sql server'],
  ['ms sql', 'sql server'],
  ['elastic', 'elasticsearch'],

  // --- Cloud / DevOps ---
  ['amazon web services', 'aws'],
  ['google cloud platform', 'gcp'],
  ['microsoft azure', 'azure'],
  ['k8s', 'kubernetes'],
  ['kube', 'kubernetes'],
  ['tf', 'terraform'],
  ['gh actions', 'github actions'],
  ['ci cd', 'ci/cd'],
  ['cicd', 'ci/cd'],

  // --- AI / ML ---
  ['ml', 'machine learning'],
  ['dl', 'deep learning'],
  ['ai', 'artificial intelligence'],
  ['nlp', 'natural language processing'],
  ['cv', 'computer vision'],
  ['sklearn', 'scikit-learn'],
  ['sk-learn', 'scikit-learn'],
  ['tf', 'tensorflow'],
  ['hf', 'hugging face'],

  // --- Mobile ---
  ['rn', 'react native'],

  // --- Misc ---
  ['tailwind', 'tailwind css'],
  ['tailwindcss', 'tailwind css'],
  ['node', 'node.js'],
  ['nodejs', 'node.js'],
  ['deno', 'deno'],
  ['bun', 'bun'],
]);

/** Education-related keywords (lower-cased). */
export const EDUCATION_KEYWORDS: Set<string> = new Set([
  // Degree types
  'bachelor', 'bachelors', "bachelor's", 'b.s.', 'b.a.', 'bs', 'ba', 'bsc',
  'master', 'masters', "master's", 'm.s.', 'm.a.', 'ms', 'ma', 'msc',
  'mba', 'm.b.a.',
  'phd', 'ph.d.', 'doctorate', 'doctoral',
  'associate', 'associates', "associate's",
  'diploma', 'certificate', 'certification',
  'degree',

  // Fields of study
  'computer science', 'computer engineering', 'software engineering',
  'information technology', 'information systems',
  'electrical engineering', 'mechanical engineering',
  'data science', 'data analytics', 'statistics',
  'mathematics', 'physics', 'biology', 'chemistry',
  'business administration', 'finance', 'economics',
  'cybersecurity', 'artificial intelligence', 'machine learning',
]);

// ---------------------------------------------------------------------------
// Utility functions
// ---------------------------------------------------------------------------

/**
 * Normalise a skill string: lower-case, trim whitespace, and resolve synonyms.
 */
export function normalizeSkill(skill: string): string {
  const cleaned = skill.toLowerCase().trim();
  return SKILL_SYNONYMS.get(cleaned) ?? cleaned;
}

/**
 * Tokenise arbitrary text and return an array of recognised skills
 * (both technical and soft) found within it.
 *
 * The matcher works in two passes:
 *  1. Multi-word skill matching (longest match first).
 *  2. Single-word token matching.
 *
 * Duplicates are removed; returned skills are in canonical form.
 */
export function extractSkillsFromText(text: string): string[] {
  if (!text || text.trim().length === 0) return [];

  const lowerText = text.toLowerCase();
  const found = new Set<string>();

  // Build a combined set of all known skills for look-up
  const allSkills = new Set<string>([...TECH_SKILLS, ...SOFT_SKILLS]);

  // 1. Multi-word skill matching – check if the skill phrase appears in the text
  for (const skill of allSkills) {
    if (skill.includes(' ') || skill.includes('-') || skill.includes('.') || skill.includes('/')) {
      // Escape special regex chars in skill name and look for word-boundary-ish match
      const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`(?:^|[\\s,;|/()\\[\\]])${escaped}(?:$|[\\s,;|/()\\[\\]])`, 'i');
      if (regex.test(lowerText)) {
        found.add(skill);
      }
    }
  }

  // 2. Single-word token matching
  // Tokenise on common separators
  const tokens = lowerText.split(/[\s,;|/()[\]{}\n\r\t]+/).filter(Boolean);

  for (const raw of tokens) {
    // Strip trailing punctuation (periods, colons, etc.) but keep special chars that are part of skill names
    const token = raw.replace(/[:]+$/g, '').trim();
    if (!token) continue;

    const normalised = normalizeSkill(token);

    if (allSkills.has(normalised)) {
      found.add(normalised);
    }
    // Also check the raw token without synonym resolution
    if (allSkills.has(token)) {
      found.add(token);
    }
  }

  // Also try synonym resolution on common multi-word abbreviations in the text
  for (const [abbr, canonical] of SKILL_SYNONYMS) {
    if (abbr.includes(' ')) {
      if (lowerText.includes(abbr)) {
        if (allSkills.has(canonical)) {
          found.add(canonical);
        }
      }
    }
  }

  return Array.from(found);
}
