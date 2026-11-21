import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Briefcase,
  Check,
  Copy,
  FileDown,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { JASHED_PROFILE } from '../data/portfolioData';
import {
  downloadResumePdf,
  formatPlainTextResume,
  getStructuredResumeData,
  ResumeTrack,
} from '../utils/resumePdf';
import { playClickThock, playHoverTick } from '../utils/soundEffects';

const TRACK_OPTIONS: { id: ResumeTrack; label: string; focus: string }[] = [
  {
    id: 'general',
    label: 'All-Round Engineer',
    focus: 'Full-Stack, Android & Applied AI',
  },
  {
    id: 'fullstack',
    label: 'Full-Stack & Backend',
    focus: 'Django · React · TypeScript · SQL',
  },
  {
    id: 'mobile-ai',
    label: 'Android & Applied AI',
    focus: 'Kotlin · Compose · YOLOv8 · OCR',
  },
];

export function ResumeDossierPage() {
  const [track, setTrack] = useState<ResumeTrack>('general');
  const [pdfSaved, setPdfSaved] = useState(false);
  const [atsCopied, setAtsCopied] = useState(false);

  const resume = getStructuredResumeData(track);

  const handleDownloadPdf = () => {
    playClickThock();
    downloadResumePdf(track);
    setPdfSaved(true);
    window.setTimeout(() => setPdfSaved(false), 2400);
  };

  const handleCopyAts = async () => {
    playClickThock();
    const plain = formatPlainTextResume(track);
    try {
      await navigator.clipboard.writeText(plain);
      setAtsCopied(true);
      window.setTimeout(() => setAtsCopied(false), 2400);
    } catch {
      // Fallback copy via textarea if clipboard permission is restricted
      const el = document.createElement('textarea');
      el.value = plain;
      el.setAttribute('readonly', '');
      el.style.position = 'absolute';
      el.style.left = '-9999px';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setAtsCopied(true);
      window.setTimeout(() => setAtsCopied(false), 2400);
    }
  };

  return (
    <section className="py-14 lg:py-20 bg-[var(--surface-page)] bg-cad-grid-light">
      <div className="max-w-[1060px] mx-auto px-6 space-y-8">
        {/* Top Recruiter Action & Track Tailoring Bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-xl">
            <p className="font-mono text-xs text-[var(--ink-accent)] tracking-wide mb-2">
              Executive CV · ATS-Structured · 2-Page PDF
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink-primary)] [text-wrap:balance]">
              Role-Tailored{' '}
              <span className="text-[var(--ink-accent)]">Curriculum Vitae</span>
            </h1>
            <p className="mt-2 text-sm text-[var(--ink-secondary)] leading-relaxed">
              Switch target role emphasis to reorder projects and tailor core competencies before exporting the 2-page PDF or copying ATS plain text.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onMouseEnter={playHoverTick}
              onClick={handleCopyAts}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] bg-[var(--surface-card)] hover:bg-[var(--surface-card-hover)] border border-[var(--border-copper)] rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {atsCopied ? (
                <>
                  <Check className="w-4 h-4 text-[var(--ink-accent)]" />
                  <span>ATS Text Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[var(--ink-accent)]" />
                  <span>Copy ATS Plain-Text</span>
                </>
              )}
            </button>

            <button
              type="button"
              onMouseEnter={playHoverTick}
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[var(--btn-solid-text)] bg-[var(--btn-solid-bg)] hover:opacity-90 rounded-xl shadow-sm transition-opacity cursor-pointer whitespace-nowrap shrink-0"
            >
              {pdfSaved ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>2-Page PDF Saved</span>
                </>
              ) : (
                <>
                  <FileDown className="w-4 h-4" />
                  <span>Download Executive PDF</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Role Track Selector */}
        <div
          role="tablist"
          aria-label="Tailor CV by target engineering track"
          className="grid grid-cols-1 sm:grid-cols-3 gap-3"
        >
          {TRACK_OPTIONS.map((opt) => {
            const active = track === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={active}
                onMouseEnter={playHoverTick}
                onClick={() => {
                  playClickThock();
                  setTrack(opt.id);
                }}
                className={`text-left rounded-2xl px-4 py-3.5 border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#241108] text-[#fff1e8] border-[#d39a6a]/70 shadow-md'
                    : 'bg-[var(--surface-card)] hover:bg-[var(--surface-card-hover)] text-[var(--ink-primary)] border-[var(--border-copper)]'
                }`}
              >
                <p
                  className={`font-display text-sm font-bold ${
                    active ? 'text-[#fff1e8]' : 'text-[var(--ink-primary)]'
                  }`}
                >
                  {opt.label}
                </p>
                <p
                  className={`font-mono text-[11px] mt-0.5 ${
                    active ? 'text-[#d39a6a]' : 'text-[var(--ink-muted)]'
                  }`}
                >
                  {opt.focus}
                </p>
              </button>
            );
          })}
        </div>

        {/* Crisp Executive CV Document Sheet */}
        <motion.article
          key={track}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-[var(--surface-card-strong)] border border-[var(--border-copper)] shadow-[var(--shadow-card)] overflow-hidden"
        >
          {/* Executive Header Band (Intentionally Dark Obsidian Header) */}
          <div className="bg-[#241108] text-[#fff1e8] px-7 sm:px-10 py-8 border-b-2 border-[#9a5a2e]">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] text-[#d39a6a] uppercase tracking-widest mb-1.5">
                  Curriculum Vitae · {resume.trackLabel}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#fff1e8]">
                  {JASHED_PROFILE.name.toUpperCase()}
                </h2>
                <p className="text-sm sm:text-base text-[#E8C9B5] font-medium mt-1">
                  {resume.headline}
                </p>
              </div>

              <div className="space-y-1 text-xs font-mono text-[#E8C9B5] md:text-right shrink-0">
                <p className="inline-flex items-center gap-1.5 md:justify-end">
                  <Mail className="w-3.5 h-3.5 text-[#d39a6a]" />
                  <span>{JASHED_PROFILE.email}</span>
                </p>
                <p className="flex items-center gap-1.5 md:justify-end">
                  <MapPin className="w-3.5 h-3.5 text-[#d39a6a]" />
                  <span>{resume.location}</span>
                </p>
                <p className="text-[#d39a6a]">
                  CST Roll {JASHED_PROFILE.roll} · Chittagong Polytechnic
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#d39a6a]/20 flex items-center gap-2 text-xs text-[#E8C9B5]">
              <Briefcase className="w-3.5 h-3.5 text-[#d39a6a] shrink-0" />
              <span>{resume.availability}</span>
            </div>
          </div>

          <div className="p-7 sm:p-10 space-y-8 text-[var(--ink-primary)]">
            {/* Executive Summary */}
            <section className="space-y-2">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--ink-accent)] pb-1.5 border-b border-[var(--border-copper)]">
                Executive Summary
              </h3>
              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">{resume.summary}</p>
            </section>

            {/* Technical Competencies */}
            <section className="space-y-3">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--ink-accent)] pb-1.5 border-b border-[var(--border-copper)]">
                Technical Competencies
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {resume.competencies.map((comp) => (
                  <div
                    key={comp.category}
                    className="rounded-xl bg-[var(--surface-card-soft)] border border-[var(--border-copper)] px-4 py-3"
                  >
                    <p className="font-mono text-[11px] font-bold text-[var(--ink-accent)] uppercase">
                      {comp.category}
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--ink-primary)] font-medium mt-1 leading-relaxed">
                      {comp.items}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Key Engineering & Product Projects */}
            <section className="space-y-4">
              <div className="flex items-center justify-between pb-1.5 border-b border-[var(--border-copper)]">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--ink-accent)]">
                  Key Engineering &amp; Product Projects
                </h3>
                <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                  Ordered for {resume.trackLabel}
                </span>
              </div>

              <div className="space-y-5">
                {resume.featuredProjects.map((proj) => (
                  <div key={proj.id} className="space-y-1.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-base font-bold text-[var(--ink-primary)]">
                        {proj.title}
                      </h4>
                      <span className="font-mono text-[11px] font-semibold text-[var(--ink-accent)]">
                        {proj.stage}
                      </span>
                    </div>
                    <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                      {proj.roleTag} · Stack: {proj.stack}
                    </p>
                    <ul className="space-y-1 pt-1 text-xs sm:text-sm text-[var(--ink-secondary)]">
                      {proj.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2 leading-relaxed">
                          <span aria-hidden="true" className="text-[var(--ink-accent)] font-bold mt-0.5">
                            —
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Collaborative & Platform Builds */}
            <section className="space-y-3">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--ink-accent)] pb-1.5 border-b border-[var(--border-copper)]">
                Collaborative &amp; Platform Builds
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {resume.additionalBuilds.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl bg-[var(--surface-card-soft)] border border-[var(--border-copper)] p-4 space-y-1.5"
                  >
                    <p className="font-display text-sm font-bold text-[var(--ink-primary)] leading-snug">
                      {item.title}
                    </p>
                    <p className="font-mono text-[10px] text-[var(--ink-accent)]">{item.stack}</p>
                    <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Education & Differentiators */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-1">
              <section className="lg:col-span-5 rounded-2xl bg-[var(--surface-card-soft)] border border-[var(--border-copper)] p-5 space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--ink-accent)]">
                  <GraduationCap className="w-4 h-4" />
                  <span>Education</span>
                </div>
                <div>
                  <h4 className="font-display text-base font-bold text-[var(--ink-primary)]">
                    {resume.education.degree}
                  </h4>
                  <p className="text-xs font-medium text-[var(--ink-secondary)] mt-0.5">
                    {resume.education.institution}
                  </p>
                  <p className="font-mono text-[11px] text-[var(--ink-accent)] mt-1">
                    {resume.education.meta}
                  </p>
                </div>
                <ul className="space-y-1 text-xs text-[var(--ink-secondary)] pt-1 border-t border-[var(--border-subtle)]">
                  {resume.education.coursework.map((cw) => (
                    <li key={cw} className="flex items-start gap-1.5">
                      <Layers className="w-3 h-3 text-[var(--ink-accent)] shrink-0 mt-1" />
                      <span>{cw}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="lg:col-span-7 rounded-2xl bg-[#241108] text-[#fff1e8] border border-[#d39a6a]/35 p-5 space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#d39a6a]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Why Hire Me First · Engineering Differentiators</span>
                </div>
                <div className="space-y-2.5">
                  {resume.differentiators.map((diff) => (
                    <div
                      key={diff.title}
                      className="rounded-xl bg-white/[0.05] border border-[#d39a6a]/20 p-3"
                    >
                      <p className="text-xs font-bold text-[#fff1e8]">{diff.title}</p>
                      <p className="text-xs text-[#E8C9B5] leading-relaxed mt-0.5">
                        {diff.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
