import { type PointerEvent, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'motion/react';
import { ArrowUpRight, Layers, LayoutGrid, Plus, X } from 'lucide-react';
import {
  INDIVIDUAL_TECH_TAGS,
  ProjectCategory,
  SELECTED_PROJECTS,
  StudentProject,
} from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';
import { Tilt3DCard } from './Tilt3DCard';
import { HighlightKeywords } from './HighlightKeywords';
import { playClickThock, playHoverTick } from '../utils/soundEffects';

const CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'flagship', label: 'Flagship' },
  { id: 'applications', label: 'Applications' },
  { id: 'experiments', label: 'Creative UI' },
];

type OverviewLayerKey = 'visual' | 'overview' | 'roadmap';

export interface ActiveSkillFilter {
  label: string;
  projectIds: string[];
}

interface ProjectsBentoProps {
  activeSkillFilter: ActiveSkillFilter | null;
  onSelectSkillFilter?: (filter: ActiveSkillFilter | null) => void;
  onClearSkillFilter: () => void;
  onOpenProject: (projectId: string) => void;
}

export function ProjectsBento({
  activeSkillFilter,
  onSelectSkillFilter,
  onClearSkillFilter,
  onOpenProject,
}: ProjectsBentoProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [hoveredSkill, setHoveredSkill] = useState<ActiveSkillFilter | null>(null);
  const [displayMode, setDisplayMode] = useState<'grid' | 'layers'>('grid');
  const [selectedLayerProjectIdx, setSelectedLayerProjectIdx] = useState(0);
  const [focusedDeckLayer, setFocusedDeckLayer] = useState<OverviewLayerKey>('visual');

  useEffect(() => {
    if (activeSkillFilter) {
      setFilter('all');
    }
  }, [activeSkillFilter]);

  const effectiveSkillFilter = hoveredSkill ?? activeSkillFilter;

  const visibleProjects =
    filter === 'all'
      ? SELECTED_PROJECTS
      : SELECTED_PROJECTS.filter((project) => project.category === filter);

  const safeLayerIdx =
    selectedLayerProjectIdx < visibleProjects.length ? selectedLayerProjectIdx : 0;
  const activeLayerProject = visibleProjects[safeLayerIdx] ?? visibleProjects[0];

  const matchedCount = effectiveSkillFilter
    ? visibleProjects.filter((p) => effectiveSkillFilter.projectIds.includes(p.id)).length
    : 0;

  return (
    <section
      id="projects"
      className="relative py-20 lg:py-28 bg-[var(--surface-page)] bg-cad-grid-light border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header + Category Tabs + Grid / Layer System Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-xl">
            <p className="font-mono text-xs text-[var(--ink-accent)] tracking-wide mb-3">
              01 · Selected Works
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink-primary)] [text-wrap:balance]">
              Tap any project photo to explore{' '}
              <span className="text-[var(--ink-accent)]">full specifications</span>,{' '}
              <span className="text-[var(--ink-primary)] underline decoration-[var(--ink-copper)] decoration-2 underline-offset-4">
                features
              </span>
              , and <span className="text-[var(--ink-accent)]">future roadmap</span>.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[var(--surface-tab-rail)] backdrop-blur-2xl rounded-xl border border-[var(--border-copper)] shadow-xs"
            >
              {CATEGORIES.map((cat) => {
                const active = filter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onMouseEnter={playHoverTick}
                    onClick={() => {
                      playClickThock();
                      setFilter(cat.id);
                      setSelectedLayerProjectIdx(0);
                    }}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[var(--btn-solid-bg)] text-[var(--btn-solid-text)] shadow-sm'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Grid vs Layered Overview View Switcher */}
            <div
              role="tablist"
              aria-label="Project showcase layout mode"
              className="inline-flex items-center gap-1 p-1 bg-[var(--surface-tab-rail)] backdrop-blur-2xl rounded-xl border border-[var(--border-copper)] shadow-xs"
            >
              <button
                type="button"
                role="tab"
                aria-selected={displayMode === 'grid'}
                onMouseEnter={playHoverTick}
                onClick={() => {
                  playClickThock();
                  setDisplayMode('grid');
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  displayMode === 'grid'
                    ? 'bg-[var(--btn-accent-bg)] text-[var(--btn-accent-text)] shadow-xs'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Grid</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={displayMode === 'layers'}
                onMouseEnter={playHoverTick}
                onClick={() => {
                  playClickThock();
                  setDisplayMode('layers');
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  displayMode === 'layers'
                    ? 'bg-[var(--btn-accent-bg)] text-[var(--btn-accent-text)] shadow-xs'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Layer View</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Individual Technology Hover-to-Highlight Strip */}
        <div
          onMouseLeave={() => setHoveredSkill(null)}
          className="mb-8 rounded-2xl bg-[var(--surface-card)] backdrop-blur-xl border border-[var(--border-copper)] px-4 py-3.5 space-y-2.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-mono text-[var(--ink-muted)]">
              Hover a skill tag to highlight matching builds
              {effectiveSkillFilter && (
                <span className="text-[var(--ink-accent)] font-semibold">
                  {' '}
                  · {matchedCount} {matchedCount === 1 ? 'project' : 'projects'} using{' '}
                  {effectiveSkillFilter.label}
                </span>
              )}
            </span>
            {activeSkillFilter && (
              <button
                type="button"
                onMouseEnter={playHoverTick}
                onClick={() => {
                  playClickThock();
                  setHoveredSkill(null);
                  onClearSkillFilter();
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-accent)] hover:text-[var(--ink-primary)] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Clear Pin</span>
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Hover individual technology tags to highlight projects"
            className="flex flex-wrap items-center gap-1.5"
          >
            {INDIVIDUAL_TECH_TAGS.map((tag) => {
              const isHovered = hoveredSkill?.label === tag.label;
              const isPinned = activeSkillFilter?.label === tag.label;
              const isActive = isHovered || isPinned;

              return (
                <button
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
                    if (!onSelectSkillFilter) return;
                    if (isPinned) {
                      onSelectSkillFilter(null);
                    } else {
                      setFilter('all');
                      onSelectSkillFilter({ label: tag.label, projectIds: tag.projectIds });
                    }
                  }}
                  className={`px-2.5 py-1 text-xs font-mono rounded-lg border transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[var(--btn-solid-bg)] text-[var(--btn-solid-text)] border-transparent shadow-xs -translate-y-0.5'
                      : 'bg-[var(--surface-card-soft)] text-[var(--ink-secondary)] border-[var(--border-copper)] hover:border-[var(--ink-accent)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <span>{tag.label}</span>
                  <span
                    className={`ml-1 text-[10px] tabular-nums ${
                      isActive ? 'opacity-85' : 'text-[var(--ink-accent)]'
                    }`}
                  >
                    {tag.projectIds.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {displayMode === 'grid' ? (
          /* Minimalist Photo + Name Project Gallery Grid with Scroll-Triggered Slide-Up */
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr"
          >
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, idx) => {
                const isLead = filter === 'all' && idx === 0;
                const isHighlighted = effectiveSkillFilter
                  ? effectiveSkillFilter.projectIds.includes(project.id)
                  : false;
                const isDimmed = Boolean(effectiveSkillFilter && !isHighlighted);

                return (
                  <SpotlightProjectCard
                    key={project.id}
                    project={project}
                    idx={idx}
                    isLead={isLead}
                    isHighlighted={isHighlighted}
                    isDimmed={isDimmed}
                    onOpenProject={onOpenProject}
                  />
                );
              })}
            </AnimatePresence>
          </motion.div>
        ) : (
          /* Layered System Overview View (2nd Section Layer Design) */
          activeLayerProject && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
            >
              {/* Left Project Selector List */}
              <div className="lg:col-span-5 space-y-2.5">
                {visibleProjects.map((proj, idx) => {
                  const active = idx === safeLayerIdx;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onMouseEnter={playHoverTick}
                      onClick={() => {
                        playClickThock();
                        setSelectedLayerProjectIdx(idx);
                      }}
                      className={`w-full text-left rounded-2xl px-4 py-3.5 border transition-all duration-150 flex items-center justify-between gap-3 cursor-pointer ${
                        active
                          ? 'bg-[var(--btn-solid-bg)] text-[var(--btn-solid-text)] border-[var(--ink-accent)] shadow-md'
                          : 'bg-[var(--surface-card)] hover:bg-[var(--surface-card-hover)] text-[var(--ink-primary)] border-[var(--border-copper)]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            active ? 'text-[var(--btn-solid-text)]/80' : 'text-[var(--ink-accent)]'
                          }`}
                        >
                          {proj.index}
                        </span>
                        <div className="min-w-0">
                          <p className="font-display text-sm sm:text-base font-bold truncate">
                            {proj.title}
                          </p>
                          <p
                            className={`text-[11px] truncate ${
                              active ? 'text-[var(--btn-solid-text)]/80' : 'text-[var(--ink-muted)]'
                            }`}
                          >
                            {proj.subtitle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className={`w-4 h-4 shrink-0 ${
                          active ? 'text-[var(--btn-solid-text)]' : 'text-[var(--ink-accent)]/70'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Right Interactive 3-Layer Overview Deck */}
              <div className="lg:col-span-7 relative min-h-[470px] sm:min-h-[520px] flex flex-col items-center justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2 rounded-3xl bg-cad-dots-light border border-[var(--border-subtle)] bg-[radial-gradient(circle_at_30%_25%,rgba(211,154,106,0.22),transparent_58%),radial-gradient(circle_at_75%_75%,rgba(154,90,46,0.14),transparent_60%)]"
                >
                  <Plus className="w-3 h-3 text-[var(--ink-accent)]/60 absolute top-3 left-3" />
                  <Plus className="w-3 h-3 text-[var(--ink-accent)]/60 absolute top-3 right-3" />
                  <Plus className="w-3 h-3 text-[var(--ink-accent)]/60 absolute bottom-3 left-3" />
                  <Plus className="w-3 h-3 text-[var(--ink-accent)]/60 absolute bottom-3 right-3" />
                </div>

                <div className="relative w-full max-w-[520px] h-[410px] sm:h-[450px]">
                  {/* Back Layer: Roadmap & Future Scope */}
                  <motion.button
                    type="button"
                    onMouseEnter={playHoverTick}
                    onClick={() => {
                      playClickThock();
                      setFocusedDeckLayer('roadmap');
                    }}
                    animate={{
                      scale: focusedDeckLayer === 'roadmap' ? 1 : 0.92,
                      rotate: focusedDeckLayer === 'roadmap' ? 0 : -3,
                      x: focusedDeckLayer === 'roadmap' ? 0 : -14,
                      y: focusedDeckLayer === 'roadmap' ? 0 : -10,
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 26 }}
                    className={`absolute inset-x-4 sm:inset-x-6 top-4 bottom-8 rounded-3xl p-5 sm:p-6 backdrop-blur-2xl border text-left cursor-pointer flex flex-col justify-between overflow-hidden ${
                      focusedDeckLayer === 'roadmap'
                        ? 'z-30 bg-[var(--surface-card-strong)] border-[var(--ink-accent)]/65 shadow-[var(--shadow-card-hover)]'
                        : 'z-10 bg-[var(--surface-card)] border-[var(--border-copper)] shadow-lg opacity-85 hover:opacity-100'
                    }`}
                  >
                    <p className="font-mono text-xs text-[var(--ink-accent)] font-semibold">
                      03 · Future Roadmap &amp; Highlights
                    </p>
                    <div className="space-y-2.5 my-auto">
                      {activeLayerProject.futureRoadmap.map((step) => (
                        <div
                          key={step.title}
                          className="rounded-xl bg-[var(--surface-card-soft)] border border-[var(--border-copper)] p-3"
                        >
                          <p className="font-mono text-[10px] text-[var(--ink-accent)]">{step.phase}</p>
                          <p className="text-xs font-bold text-[var(--ink-primary)]">{step.title}</p>
                        </div>
                      ))}
                    </div>
                    <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                      Tap layer to focus · Click Open below
                    </span>
                  </motion.button>

                  {/* Mid Layer: Project Overview & Architecture (Intentionally Dark Card) */}
                  <motion.button
                    type="button"
                    onMouseEnter={playHoverTick}
                    onClick={() => {
                      playClickThock();
                      setFocusedDeckLayer('overview');
                    }}
                    animate={{
                      scale: focusedDeckLayer === 'overview' ? 1 : 0.94,
                      rotate: focusedDeckLayer === 'overview' ? 0 : 2.5,
                      x: focusedDeckLayer === 'overview' ? 0 : 14,
                      y: focusedDeckLayer === 'overview' ? 0 : 10,
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 26 }}
                    className={`absolute inset-x-4 sm:inset-x-6 top-6 bottom-6 rounded-3xl p-5 sm:p-6 backdrop-blur-2xl border text-left cursor-pointer flex flex-col justify-between overflow-hidden ${
                      focusedDeckLayer === 'overview'
                        ? 'z-30 bg-[#241108]/95 text-[#fff1e8] border-[#d39a6a]/65 shadow-[0_28px_70px_rgba(36,17,8,0.45)]'
                        : 'z-20 bg-[#3e1f0f]/90 text-[#fff1e8] border-[#d39a6a]/35 shadow-xl opacity-90 hover:opacity-100'
                    }`}
                  >
                    <p className="font-mono text-xs text-[#d39a6a] font-semibold">
                      02 · Project Overview &amp; Architecture
                    </p>
                    <div className="space-y-3 my-auto">
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#fff1e8]">
                        {activeLayerProject.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#E8C9B5] leading-relaxed line-clamp-4">
                        <HighlightKeywords text={activeLayerProject.whatItDoes} variant="dark" />
                      </p>
                      <p className="font-mono text-[11px] text-[#d39a6a]">
                        {activeLayerProject.stack.join(' · ')}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] text-[#E8C9B5]">
                      {activeLayerProject.metric}
                    </span>
                  </motion.button>

                  {/* Front Layer: Visual Interface Card */}
                  <motion.button
                    type="button"
                    onMouseEnter={playHoverTick}
                    onClick={() => {
                      playClickThock();
                      setFocusedDeckLayer('visual');
                    }}
                    animate={{
                      scale: focusedDeckLayer === 'visual' ? 1 : 0.91,
                      rotate: focusedDeckLayer === 'visual' ? 0 : -1.5,
                      x: focusedDeckLayer === 'visual' ? 0 : -6,
                      y: focusedDeckLayer === 'visual' ? 0 : 16,
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 26 }}
                    className={`absolute inset-x-4 sm:inset-x-6 top-5 bottom-7 rounded-3xl p-4 backdrop-blur-2xl border text-left cursor-pointer flex flex-col justify-between overflow-hidden ${
                      focusedDeckLayer === 'visual'
                        ? 'z-30 bg-[var(--surface-card-strong)] border-[var(--ink-accent)]/60 shadow-[var(--shadow-card-hover)]'
                        : 'z-10 bg-[var(--surface-card)] border-[var(--border-copper)] shadow-lg opacity-85 hover:opacity-100'
                    }`}
                  >
                    <div className="flex-1 overflow-hidden">
                      <ProjectVisual project={activeLayerProject} featured />
                    </div>
                    <div className="pt-3 px-2 flex items-center justify-between gap-3">
                      <span className="font-display text-base font-bold text-[var(--ink-primary)] truncate">
                        {activeLayerProject.title}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--ink-accent)] shrink-0">
                        01 · Interface
                      </span>
                    </div>
                  </motion.button>
                </div>

                {/* Bottom Controls: Layer Switcher + Open Full Project Page CTA */}
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <div className="flex items-center gap-1 p-1 rounded-xl bg-[var(--surface-tab-rail)] backdrop-blur-xl border border-[var(--border-copper)]">
                    {(
                      [
                        { id: 'visual', label: '01 · Interface' },
                        { id: 'overview', label: '02 · Overview' },
                        { id: 'roadmap', label: '03 · Roadmap' },
                      ] as const
                    ).map((layer) => (
                      <button
                        key={layer.id}
                        type="button"
                        onMouseEnter={playHoverTick}
                        onClick={() => {
                          playClickThock();
                          setFocusedDeckLayer(layer.id);
                        }}
                        className={`px-3 py-1.5 text-[11px] font-mono rounded-lg transition-all cursor-pointer ${
                          focusedDeckLayer === layer.id
                            ? 'bg-[var(--btn-solid-bg)] text-[var(--btn-solid-text)] shadow-xs'
                            : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        {layer.label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onMouseEnter={playHoverTick}
                    onClick={() => {
                      playClickThock();
                      onOpenProject(activeLayerProject.id);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[var(--btn-accent-text)] bg-[var(--btn-accent-bg)] hover:opacity-90 rounded-xl transition-opacity cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Open Full Project Page</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          )
        )}
      </div>
    </section>
  );
}

interface SpotlightProjectCardProps {
  project: StudentProject;
  idx: number;
  isLead: boolean;
  isHighlighted: boolean;
  isDimmed: boolean;
  onOpenProject: (projectId: string) => void;
}

function SpotlightProjectCard({
  project,
  idx,
  isLead,
  isHighlighted,
  isDimmed,
  onOpenProject,
}: SpotlightProjectCardProps) {
  const trackerRef = useRef<HTMLElement>(null);
  const [isSpotlightActive, setIsSpotlightActive] = useState(false);

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const springX = useSpring(mouseX, { stiffness: 340, damping: 32, mass: 0.45 });
  const springY = useSpring(mouseY, { stiffness: 340, damping: 32, mass: 0.45 });

  const surfaceSpotlight = useMotionTemplate`radial-gradient(360px circle at ${springX}px ${springY}px, rgba(211, 154, 106, 0.24), rgba(154, 90, 46, 0.08) 46%, transparent 74%)`;
  const borderSpotlight = useMotionTemplate`radial-gradient(240px circle at ${springX}px ${springY}px, rgba(154, 90, 46, 0.68), rgba(211, 154, 106, 0.35) 45%, transparent 72%)`;

  const updatePointer = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch') return;
    const rect = trackerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      exit={{ opacity: 0, y: 20, scale: 0.96 }}
      whileHover={{ y: -5 }}
      transition={{
        duration: 0.56,
        delay: (idx % 3) * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      ref={trackerRef}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'touch') {
          updatePointer(e);
          setIsSpotlightActive(true);
        }
      }}
      onPointerMove={updatePointer}
      onPointerLeave={() => setIsSpotlightActive(false)}
      className={isLead ? 'sm:col-span-2 lg:col-span-2 flex' : 'flex'}
    >
      <Tilt3DCard
        maxTilt={6}
        glareOpacity={0}
        onMouseEnter={playHoverTick}
        onClick={() => {
          playClickThock();
          onOpenProject(project.id);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            playClickThock();
            onOpenProject(project.id);
          }
        }}
        role="button"
        tabIndex={0}
        ariaLabel={`${project.title} — Open full specification, features, and roadmap`}
        className={`group w-full rounded-3xl border backdrop-blur-2xl transition-all duration-200 flex flex-col p-3.5 sm:p-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink-accent)] ${
          isHighlighted
            ? 'bg-[var(--surface-card-strong)] border-[var(--ink-accent)] ring-2 ring-[var(--ink-copper)]/45 shadow-[0_14px_40px_rgba(154,90,46,0.22)]'
            : 'bg-[var(--surface-card)] border-[var(--border-copper)] hover:bg-[var(--surface-card-hover)] hover:border-[var(--ink-accent)]/60 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)]'
        }`}
      >
        {/* Framer Motion Pointer-Following Spotlight & Perimeter Rim Layers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden z-10"
        >
          <motion.div
            style={{ background: surfaceSpotlight }}
            className={`absolute inset-0 transition-opacity duration-300 ${
              isSpotlightActive ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <motion.div
            style={{
              background: borderSpotlight,
              padding: '1.5px',
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }}
            className={`absolute inset-0 rounded-[inherit] transition-opacity duration-300 ${
              isSpotlightActive ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>

        <div
          style={{ transformStyle: 'preserve-3d' }}
          className={`relative z-20 flex-1 flex flex-col justify-between transition-opacity duration-200 ${
            isDimmed ? 'opacity-45 group-hover:opacity-100' : 'opacity-100'
          }`}
        >
          <div style={{ transform: 'translateZ(12px)' }}>
            <ProjectVisual project={project} featured={isLead} />
          </div>

          <div
            style={{ transform: 'translateZ(18px)' }}
            className="px-2 pt-4 pb-1.5 flex items-center justify-between gap-3"
          >
            <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--ink-primary)] tracking-tight group-hover:text-[var(--ink-accent)] transition-colors truncate">
              {project.title}
            </h3>

            <ArrowUpRight className="w-4 h-4 text-[var(--ink-accent)]/80 group-hover:text-[var(--ink-accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
          </div>
        </div>
      </Tilt3DCard>
    </motion.article>
  );
}
