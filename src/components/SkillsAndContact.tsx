import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUp, ArrowUpRight, Check, Copy, Filter, Send, X } from 'lucide-react';
import {
  INDIVIDUAL_TECH_TAGS,
  JASHED_PROFILE,
  SELECTED_PROJECTS,
  TECH_AREAS,
  TechMaturity,
} from '../data/portfolioData';
import type { ActiveSkillFilter } from './ProjectsBento';
import { HighlightKeywords } from './HighlightKeywords';
import { playClickThock, playHoverTick } from '../utils/soundEffects';

const MATURITY_FILTERS: TechMaturity[] = ['All', 'Hands-On', 'Learning', 'Exploring'];

interface SkillsAndContactProps {
  activeSkillFilter: ActiveSkillFilter | null;
  onSelectSkillFilter: (
    filter: ActiveSkillFilter | null,
    scrollToProjects?: boolean
  ) => void;
  section?: 'skills' | 'contact' | 'both';
  onJumpToProjects?: () => void;
  onOpenProject?: (projectId: string) => void;
}

export function SkillsAndContact({
  activeSkillFilter,
  onSelectSkillFilter,
  section = 'both',
  onJumpToProjects,
  onOpenProject,
}: SkillsAndContactProps) {
  const [activeGroupId, setActiveGroupId] = useState(TECH_AREAS[0].id);
  const [maturityFilter, setMaturityFilter] = useState<TechMaturity>('All');
  const [hoveredSkill, setHoveredSkill] = useState<ActiveSkillFilter | null>(null);
  const [copied, setCopied] = useState(false);

  const effectiveSkillFilter = hoveredSkill ?? activeSkillFilter;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  const activeGroup = TECH_AREAS.find((g) => g.id === activeGroupId) ?? TECH_AREAS[0];
  const visibleItems =
    maturityFilter === 'All'
      ? activeGroup.items
      : activeGroup.items.filter((item) => item.maturity === maturityFilter);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(JASHED_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormError('Please fill in your name, email address, and message.');
      return;
    }
    setFormError('');
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  const scrollToProjects = () => {
    if (onJumpToProjects) {
      onJumpToProjects();
      return;
    }
    const el = document.querySelector('#projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const showSkills = section === 'skills' || section === 'both';
  const showContact = section === 'contact' || section === 'both';

  return (
    <>
      {/* Honest Technology & Tools Matrix */}
      {showSkills && (
      <section id="skills" className="py-16 lg:py-24 bg-[var(--surface-page)] bg-cad-grid-light border-b border-[var(--border-subtle)]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-xl">
              <p className="font-mono text-xs text-[var(--ink-accent)] tracking-wide mb-3">
                04 · Technology &amp; Tools
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink-primary)] [text-wrap:balance]">
                Separating <span className="text-[var(--ink-accent)]">hands-on tools</span> from
                technologies I am <span className="text-[var(--ink-secondary)]">learning</span> or{' '}
                <span className="text-[var(--ink-accent)]">exploring</span>.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Technology domains"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[var(--surface-tab-rail)] border border-[var(--border-copper)] rounded-xl self-start lg:self-auto"
            >
              {TECH_AREAS.map((group) => {
                const active = group.id === activeGroupId;
                return (
                  <motion.button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveGroupId(group.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                    className={`relative px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'text-[var(--ink-primary)]'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="tech-domain-active"
                        transition={{ type: 'spring', stiffness: 480, damping: 36 }}
                        aria-hidden="true"
                        className="absolute inset-0 bg-[var(--surface-card-strong)] border border-[var(--border-copper)] rounded-lg shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{group.title}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Skill Category Relative Proficiency Progress Bars */}
          <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            {TECH_AREAS.map((area, idx) => {
              const isActiveArea = area.id === activeGroupId;
              return (
                <motion.button
                  key={area.id}
                  type="button"
                  onClick={() => setActiveGroupId(area.id)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                  className={`text-left rounded-2xl border p-5 space-y-3 transition-all duration-150 cursor-pointer ${
                    isActiveArea
                      ? 'bg-[var(--surface-card-strong)] border-[var(--ink-accent)] ring-2 ring-[var(--ink-accent)]/20 shadow-sm'
                      : 'bg-[var(--surface-card)] border-[var(--border-copper)] hover:border-[var(--ink-accent)]/45 hover:bg-[var(--surface-card-hover)]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-display text-sm font-bold text-[var(--ink-primary)]">
                        <span className="font-mono text-[11px] text-[var(--ink-accent)] mr-1.5 tabular-nums">
                          0{idx + 1}
                        </span>
                        {area.title}
                      </p>
                      <p className="text-xs text-[var(--ink-muted)] mt-0.5">{area.proficiencySummary}</p>
                    </div>
                    <span className="font-mono text-xs font-semibold text-[var(--ink-accent)] tabular-nums shrink-0">
                      {area.proficiencyLevel}%
                    </span>
                  </div>

                  <div
                    role="progressbar"
                    aria-label={`${area.title} relative proficiency`}
                    aria-valuenow={area.proficiencyLevel}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="h-2 w-full rounded-full bg-[var(--border-copper)]/40 overflow-hidden"
                  >
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: area.proficiencyLevel / 100 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 0.65,
                        delay: idx * 0.08,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className={`h-full w-full origin-left rounded-full transition-colors duration-200 ${
                        isActiveArea ? 'bg-[var(--ink-accent)]' : 'bg-[var(--ink-copper)]'
                      }`}
                    />
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Interactive Hover Skill-to-Project Bento Highlighter */}
          <div
            onMouseLeave={() => setHoveredSkill(null)}
            className="mb-8 rounded-2xl bg-[var(--surface-card)] backdrop-blur-xl border border-[var(--border-copper)] p-5 sm:p-6 space-y-4 shadow-[var(--shadow-card)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--ink-primary)]">
                <Filter className="w-3.5 h-3.5 text-[var(--ink-accent)]" />
                <span>
                  Hover any individual technology tag to highlight matching projects in the bento grid
                </span>
                {effectiveSkillFilter && (
                  <span className="font-mono text-[var(--ink-accent)] font-semibold">
                    · {effectiveSkillFilter.projectIds.length}{' '}
                    {effectiveSkillFilter.projectIds.length === 1 ? 'match' : 'matches'} (
                    {effectiveSkillFilter.label})
                  </span>
                )}
              </div>

              {activeSkillFilter && (
                <div className="flex items-center gap-3">
                  <motion.button
                    type="button"
                    onMouseEnter={playHoverTick}
                    onClick={() => {
                      playClickThock();
                      scrollToProjects();
                    }}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ duration: 0.14 }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-accent)] hover:text-[var(--ink-primary)] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Jump to Main Bento Grid</span>
                    <ArrowUp className="w-3.5 h-3.5" />
                  </motion.button>
                  <motion.button
                    type="button"
                    onMouseEnter={playHoverTick}
                    onClick={() => {
                      playClickThock();
                      setHoveredSkill(null);
                      onSelectSkillFilter(null, false);
                    }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ duration: 0.14 }}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Clear</span>
                  </motion.button>
                </div>
              )}
            </div>

            <div
              role="group"
              aria-label="Filter projects by individual technology tag"
              className="flex flex-wrap items-center gap-2"
            >
              <motion.button
                type="button"
                aria-pressed={activeSkillFilter === null}
                onMouseEnter={() => {
                  playHoverTick();
                  setHoveredSkill(null);
                }}
                onClick={() => {
                  playClickThock();
                  setHoveredSkill(null);
                  onSelectSkillFilter(null, false);
                }}
                whileHover={{ y: -1.5, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 500, damping: 28 }}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  effectiveSkillFilter === null
                    ? 'bg-[var(--btn-solid-bg)] text-[var(--btn-solid-text)] border-[var(--btn-solid-bg)] ring-2 ring-[var(--ink-accent)]/20 shadow-sm'
                    : 'bg-[var(--surface-card-soft)] text-[var(--ink-secondary)] border-[var(--border-copper)] hover:text-[var(--ink-primary)] hover:border-[var(--ink-accent)]/45'
                }`}
              >
                All Projects
              </motion.button>

              {INDIVIDUAL_TECH_TAGS.map((tag) => {
                const isPinned = activeSkillFilter?.label === tag.label;
                const isHovered = hoveredSkill?.label === tag.label;
                const isActive = isPinned || isHovered;
                return (
                  <motion.button
                    key={tag.label}
                    type="button"
                    aria-pressed={isPinned}
                    onMouseEnter={() => {
                      playHoverTick();
                      setHoveredSkill({ label: tag.label, projectIds: tag.projectIds });
                    }}
                    onFocus={() =>
                      setHoveredSkill({ label: tag.label, projectIds: tag.projectIds })
                    }
                    onBlur={() => setHoveredSkill(null)}
                    onClick={() => {
                      playClickThock();
                      onSelectSkillFilter(
                        isPinned ? null : { label: tag.label, projectIds: tag.projectIds },
                        !isPinned
                      );
                    }}
                    whileHover={{ y: -1.5, scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 28 }}
                    className={`px-3 py-1.5 text-xs font-mono font-medium rounded-lg border transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[var(--btn-accent-bg)] text-[var(--btn-accent-text)] border-[var(--ink-accent)] ring-2 ring-[var(--ink-accent)]/25 shadow-sm'
                        : 'bg-[var(--surface-card-soft)] text-[var(--ink-secondary)] border-[var(--border-copper)] hover:border-[var(--ink-accent)]/50 hover:bg-[var(--surface-card-hover)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    <span>{tag.label}</span>
                    <span
                      className={`ml-1.5 font-mono text-[11px] tabular-nums ${
                        isActive ? 'text-[var(--btn-accent-text)]/85' : 'text-[var(--ink-muted)]'
                      }`}
                    >
                      ({tag.projectIds.length})
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Live Synchronized Bento Grid Highlight Matrix */}
            <div className="pt-2 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {SELECTED_PROJECTS.map((proj) => {
                const isMatched = effectiveSkillFilter
                  ? effectiveSkillFilter.projectIds.includes(proj.id)
                  : false;
                const isDimmed = Boolean(effectiveSkillFilter && !isMatched);

                return (
                  <button
                    key={proj.id}
                    type="button"
                    onMouseEnter={playHoverTick}
                    onClick={() => {
                      playClickThock();
                      if (onOpenProject) {
                        onOpenProject(proj.id);
                      } else if (effectiveSkillFilter) {
                        onSelectSkillFilter(effectiveSkillFilter, true);
                      } else {
                        scrollToProjects();
                      }
                    }}
                    className={`group text-left rounded-xl p-3 border transition-all duration-200 cursor-pointer flex flex-col justify-between gap-1.5 ${
                      isMatched
                        ? 'bg-[#241108] text-[#fff1e8] border-[#d39a6a] ring-2 ring-[#d39a6a]/55 shadow-[0_10px_26px_rgba(154,90,46,0.28)] -translate-y-0.5'
                        : isDimmed
                        ? 'bg-[var(--surface-card-soft)] text-[var(--ink-secondary)] border-[var(--border-subtle)] opacity-35 hover:opacity-80'
                        : 'bg-[var(--surface-card-soft)] hover:bg-[var(--surface-card-hover)] text-[var(--ink-primary)] border-[var(--border-copper)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[10px] tabular-nums ${
                          isMatched ? 'text-[#d39a6a]' : 'text-[var(--ink-accent)]'
                        }`}
                      >
                        {proj.index} · {proj.categoryLabel.split('/')[0].trim()}
                      </span>
                      <ArrowUpRight
                        className={`w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isMatched ? 'text-[#d39a6a]' : 'text-[var(--ink-accent)]/70'
                        }`}
                      />
                    </div>
                    <p
                      className={`font-display text-xs sm:text-sm font-bold truncate ${
                        isMatched ? 'text-[#fff1e8]' : 'text-[var(--ink-primary)]'
                      }`}
                    >
                      {proj.title}
                    </p>
                    <p
                      className={`font-mono text-[10px] truncate ${
                        isMatched ? 'text-[#E8C9B5]' : 'text-[var(--ink-muted)]'
                      }`}
                    >
                      {proj.stack.slice(0, 3).join(' · ')}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <p className="text-sm text-[var(--ink-secondary)]">{activeGroup.subtitle}</p>

            {/* Maturity Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter by experience level"
              className="inline-flex items-center gap-1 p-1 bg-[var(--surface-tab-rail)] border border-[var(--border-copper)] rounded-lg self-start sm:self-auto"
            >
              {MATURITY_FILTERS.map((level) => {
                const active = maturityFilter === level;
                return (
                  <motion.button
                    key={level}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setMaturityFilter(level)}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: 'spring', stiffness: 480, damping: 30 }}
                    className={`relative px-2.5 py-1 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'text-[var(--btn-accent-text)]'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="maturity-filter-active"
                        transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                        aria-hidden="true"
                        className="absolute inset-0 bg-[var(--btn-accent-bg)] rounded-md"
                      />
                    )}
                    <span className="relative z-10">{level}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {visibleItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {visibleItems.map((item, idx) => {
                const isCardHighlighted = effectiveSkillFilter?.label === item.name;
                return (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                    onMouseEnter={() => {
                      playHoverTick();
                      setHoveredSkill({
                        label: item.name,
                        projectIds: item.relatedProjectIds,
                      });
                    }}
                    onMouseLeave={() => setHoveredSkill(null)}
                    className={`rounded-2xl border p-6 flex flex-col justify-between gap-4 transition-all duration-150 ${
                      isCardHighlighted
                        ? 'bg-[var(--surface-card-strong)] border-[var(--ink-accent)] ring-2 ring-[var(--ink-accent)]/25 shadow-sm'
                        : 'bg-[var(--surface-card)] border-[var(--border-copper)] hover:border-[var(--ink-accent)]/45'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                          {item.name}
                        </h3>
                        <span className="font-mono text-xs text-[var(--ink-accent)] whitespace-nowrap shrink-0">
                          {item.maturity}
                        </span>
                      </div>
                      <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                        <HighlightKeywords text={item.note} variant="light" />
                      </p>

                      {/* Individual Skill Relative Familiarity Bar */}
                      <div className="pt-2 space-y-1.5">
                        <div className="flex items-center justify-between text-[11px] font-mono text-[var(--ink-muted)]">
                          <span>Relative familiarity</span>
                          <span className="tabular-nums text-[var(--ink-primary)]">
                            {item.relativeLevel}%
                          </span>
                        </div>
                        <div
                          role="progressbar"
                          aria-label={`${item.name} relative familiarity`}
                          aria-valuenow={item.relativeLevel}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          className="h-1.5 w-full rounded-full bg-[var(--border-copper)]/40 overflow-hidden"
                        >
                          <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: item.relativeLevel / 100 }}
                            transition={{
                              duration: 0.5,
                              delay: idx * 0.05,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className={`h-full w-full origin-left rounded-full ${
                              item.maturity === 'Hands-On'
                                ? 'bg-[var(--ink-accent)]'
                                : item.maturity === 'Learning'
                                ? 'bg-[var(--ink-copper)]'
                                : 'bg-[var(--ink-muted)]/60'
                            }`}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                      <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                        {item.relatedProjectIds.length}{' '}
                        {item.relatedProjectIds.length === 1 ? 'project' : 'projects'}
                      </span>

                      <motion.button
                        type="button"
                        aria-pressed={isCardHighlighted}
                        onClick={() =>
                          onSelectSkillFilter(
                            isCardHighlighted
                              ? null
                              : { label: item.name, projectIds: item.relatedProjectIds },
                            !isCardHighlighted
                          )
                        }
                        whileHover={{ scale: 1.03, y: -1 }}
                        whileTap={{ scale: 0.96 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                          isCardHighlighted
                            ? 'bg-[var(--btn-accent-bg)] text-[var(--btn-accent-text)] border-[var(--ink-accent)] ring-2 ring-[var(--ink-accent)]/25 shadow-sm'
                            : 'bg-[var(--surface-card-soft)] text-[var(--ink-primary)] border-[var(--border-copper)] hover:bg-[var(--surface-card-hover)] hover:border-[var(--ink-accent)]/45 hover:text-[var(--ink-accent)]'
                        }`}
                      >
                        {isCardHighlighted ? (
                          <>
                            <X className="w-3.5 h-3.5" />
                            <span>Clear Highlight</span>
                          </>
                        ) : (
                          <>
                            <span>Highlight in Bento</span>
                            <ArrowUp className="w-3.5 h-3.5" />
                          </>
                        )}
                      </motion.button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl bg-[var(--surface-card)] border border-[var(--border-copper)] p-8 text-center">
              <p className="text-sm text-[var(--ink-secondary)]">
                No entries in this category for &ldquo;{maturityFilter}&rdquo;. Switch to{' '}
                <button
                  type="button"
                  onClick={() => setMaturityFilter('All')}
                  className="text-[var(--ink-accent)] font-medium underline cursor-pointer"
                >
                  All
                </button>{' '}
                to view the full stack.
              </p>
            </div>
          )}

          <p className="mt-6 text-xs text-[var(--ink-muted)]">
            Note: This list reflects a transparent mix of hands-on coursework, prototype builds,
            and technologies I am actively researching—not claims of senior mastery.
          </p>
        </div>
      </section>
      )}

      {/* Contact & Collaboration Section */}
      {showContact && (
      <section id="contact" className="py-20 lg:py-28 bg-[var(--surface-subtle)] bg-cad-dots-light">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="font-mono text-xs text-[var(--ink-accent)] tracking-wide mb-3">
                  05 · Let&apos;s Connect
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink-primary)] [text-wrap:balance]">
                  Have an <span className="text-[var(--ink-accent)]">idea</span> or{' '}
                  <span className="text-[var(--ink-secondary)]">product</span> worth building together?
                </h2>
              </div>

              <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                I&apos;m interested in connecting with people who care about{' '}
                <span className="text-[var(--ink-accent)] font-semibold bg-[var(--surface-card-soft)] border border-[var(--border-copper)] px-1 rounded-[4px]">
                  software architecture
                </span>
                ,{' '}
                <span className="text-[var(--ink-primary)] font-semibold bg-[var(--surface-card-soft)] border border-[var(--border-copper)] px-1 rounded-[4px]">
                  AI-powered tools
                </span>
                , creative interfaces, and building meaningful digital products.
              </p>

              <div className="rounded-3xl bg-[var(--surface-card)] backdrop-blur-xl border border-[var(--border-copper)] p-6 space-y-4 shadow-[var(--shadow-card)]">
                <div>
                  <p className="text-xs text-[var(--ink-muted)]">Direct Email</p>
                  <div className="mt-1 flex items-center justify-between gap-3">
                    <span className="font-mono text-sm font-medium text-[var(--ink-primary)] truncate">
                      {JASHED_PROFILE.email}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] bg-[var(--surface-card-soft)] border border-[var(--border-copper)] hover:border-[var(--ink-accent)]/50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[var(--ink-accent)]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="h-px bg-[var(--border-subtle)]" />

                <div className="flex items-center justify-between text-xs text-[var(--ink-secondary)]">
                  <span>GitHub</span>
                  <span className="font-mono text-[var(--ink-muted)]">{JASHED_PROFILE.githubStatus}</span>
                </div>

                <div className="h-px bg-[var(--border-subtle)]" />

                <div className="flex items-center justify-between text-xs text-[var(--ink-secondary)]">
                  <span>{JASHED_PROFILE.institution}</span>
                  <span className="font-mono tabular-nums">Roll {JASHED_PROFILE.roll}</span>
                </div>
              </div>
            </div>

            {/* Interactive Message Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-3xl bg-[var(--surface-card)] backdrop-blur-2xl border border-[var(--border-copper)] p-6 sm:p-8 space-y-5 shadow-[var(--shadow-card)]"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[var(--ink-primary)]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (submitted) setSubmitted(false);
                      }}
                      placeholder="Amina Rahman"
                      className="w-full px-3.5 py-2.5 text-sm bg-[var(--surface-card-strong)] border border-[var(--border-copper)] rounded-lg text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--ink-accent)]/35 focus:border-[var(--ink-accent)]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[var(--ink-primary)]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (submitted) setSubmitted(false);
                      }}
                      placeholder="amina@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[var(--surface-card-strong)] border border-[var(--border-copper)] rounded-lg text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--ink-accent)]/35 focus:border-[var(--ink-accent)]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[var(--ink-primary)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="Share a product idea, collaboration, or engineering discussion..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[var(--surface-card-strong)] border border-[var(--border-copper)] rounded-lg text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--ink-accent)]/35 focus:border-[var(--ink-accent)] resize-y"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-rose-500">
                    {formError}
                  </p>
                )}

                {submitted && (
                  <p role="status" className="text-xs font-medium text-[var(--ink-accent)]">
                    Message prepared for {JASHED_PROFILE.name}. Thank you for reaching out.
                  </p>
                )}

                <div className="flex items-center justify-between gap-4 pt-1">
                  <span className="text-xs text-[var(--ink-muted)]">
                    {JASHED_PROFILE.tagline}
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[var(--btn-accent-text)] bg-[var(--btn-accent-bg)] hover:opacity-90 active:scale-[0.98] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
      )}
    </>
  );
}
