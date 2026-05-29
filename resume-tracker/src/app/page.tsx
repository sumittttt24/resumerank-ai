import Link from 'next/link';
import { Upload, Brain, Trophy, ArrowRight, Sparkles, Zap, Shield } from 'lucide-react';

const features = [
  {
    icon: Upload,
    title: 'Upload Resumes',
    description:
      'Drag & drop multiple resumes at once. Supports PDF, DOC, and DOCX formats with instant text extraction.',
    gradient: 'from-blue-500 to-cyan-500',
    shadowColor: 'shadow-blue-500/20',
  },
  {
    icon: Brain,
    title: 'AI-Powered Analysis',
    description:
      'Advanced NLP algorithms analyze skills, experience, and education to match candidates against your job description.',
    gradient: 'from-brand-500 to-purple-500',
    shadowColor: 'shadow-brand-500/20',
  },
  {
    icon: Trophy,
    title: 'Smart Rankings',
    description:
      'Get instant ranked results with detailed score breakdowns. Export to CSV or Excel for your hiring pipeline.',
    gradient: 'from-amber-500 to-orange-500',
    shadowColor: 'shadow-amber-500/20',
  },
];

const stats = [
  { value: '10x', label: 'Faster Screening' },
  { value: '95%', label: 'Accuracy Rate' },
  { value: '500+', label: 'Resumes at Once' },
];

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* ---- Background Decorative Orbs ---- */}
      <div className="orb w-[600px] h-[600px] bg-brand-600 top-[-200px] left-[-200px] animate-float" />
      <div
        className="orb w-[500px] h-[500px] bg-purple-600 top-[20%] right-[-150px] animate-float"
        style={{ animationDelay: '2s' }}
      />
      <div
        className="orb w-[400px] h-[400px] bg-pink-600 bottom-[-100px] left-[30%] animate-float"
        style={{ animationDelay: '4s' }}
      />

      {/* Hero glow */}
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />

      {/* ---- Content ---- */}
      <div className="relative z-10">
        {/* ======== HERO SECTION ======== */}
        <section className="flex flex-col items-center justify-center text-center px-4 pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pt-40 lg:pb-32">
          {/* Badge */}
          <div
            className="animate-fade-in mb-8 inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-sm font-medium text-brand-300"
          >
            <Sparkles className="h-4 w-4" />
            AI-Powered Resume Screening
          </div>

          {/* Title */}
          <h1
            className="animate-slide-up max-w-4xl text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight"
            style={{ animationDelay: '0.1s', animationFillMode: 'backwards' }}
          >
            <span className="gradient-text">ResumeRank</span>{' '}
            <span className="text-white">AI</span>
          </h1>

          {/* Subtitle */}
          <p
            className="animate-slide-up mt-6 max-w-2xl text-lg sm:text-xl text-surface-300 leading-relaxed"
            style={{ animationDelay: '0.2s', animationFillMode: 'backwards' }}
          >
            Intelligent Resume Screening & Candidate Ranking.
            <br className="hidden sm:block" />
            Upload resumes, match against job descriptions, and find top talent — <span className="text-white font-medium">instantly</span>.
          </p>

          {/* CTA Buttons */}
          <div
            className="animate-slide-up mt-10 flex flex-col sm:flex-row items-center gap-4"
            style={{ animationDelay: '0.35s', animationFillMode: 'backwards' }}
          >
            <Link href="/upload" className="btn-primary inline-flex items-center gap-2 text-base">
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/dashboard" className="btn-secondary inline-flex items-center gap-2 text-base">
              View Dashboard
            </Link>
          </div>

          {/* Stats Row */}
          <div
            className="animate-slide-up mt-16 grid grid-cols-3 gap-8 sm:gap-16"
            style={{ animationDelay: '0.5s', animationFillMode: 'backwards' }}
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-extrabold gradient-text">{stat.value}</div>
                <div className="mt-1 text-sm text-surface-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ======== FEATURES SECTION ======== */}
        <section className="mx-auto max-w-6xl px-4 pb-24 sm:pb-32">
          <div className="text-center mb-16">
            <h2
              className="animate-slide-up text-3xl sm:text-4xl font-bold"
              style={{ animationDelay: '0.1s', animationFillMode: 'backwards' }}
            >
              How It <span className="gradient-text">Works</span>
            </h2>
            <p
              className="animate-slide-up mt-4 text-surface-400 text-lg max-w-xl mx-auto"
              style={{ animationDelay: '0.2s', animationFillMode: 'backwards' }}
            >
              Three simple steps to find your perfect candidate
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="animate-slide-up glass-card-hover p-8 group"
                  style={{ animationDelay: `${0.15 + i * 0.12}s`, animationFillMode: 'backwards' }}
                >
                  {/* Step Number */}
                  <div className="mb-4 text-xs font-bold tracking-widest text-surface-500 uppercase">
                    Step {i + 1}
                  </div>

                  {/* Icon */}
                  <div
                    className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.gradient} shadow-lg ${feature.shadowColor} transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon className="h-7 w-7 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>

                  {/* Description */}
                  <p className="text-surface-400 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ======== BOTTOM CTA ======== */}
        <section className="mx-auto max-w-4xl px-4 pb-24 sm:pb-32">
          <div
            className="animate-slide-up glass-card p-10 sm:p-14 text-center relative overflow-hidden"
            style={{ animationDelay: '0.2s', animationFillMode: 'backwards' }}
          >
            {/* Inner glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 to-purple-500/5 pointer-events-none" />
            <div className="relative z-10">
              <div className="flex justify-center gap-3 mb-6">
                <Zap className="h-6 w-6 text-brand-400" />
                <Shield className="h-6 w-6 text-purple-400" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Ready to <span className="gradient-text">streamline</span> your hiring?
              </h2>
              <p className="text-surface-400 text-lg max-w-lg mx-auto mb-8">
                Stop manually screening hundreds of resumes. Let AI find your best candidates in seconds.
              </p>
              <Link href="/upload" className="btn-primary inline-flex items-center gap-2 text-base">
                Start Screening Now
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
