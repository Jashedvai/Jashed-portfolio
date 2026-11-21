import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { ChevronDown, Compass } from 'lucide-react';
import { JASHED_PROFILE, JOURNEY_STEPS } from '../data/portfolioData';
import { HighlightKeywords } from './HighlightKeywords';

export function AchievementsTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [expandedId, setExpandedId] = useState<string>(JOURNEY_STEPS[0].id);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  // Smooth compositor-only vertical track progress
  const trackScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="journey"
      className="py-20 lg:py-28 bg-[var(--surface-page)] bg-cad-dots-light border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Journey & Vision Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div>
              <p className="font-mono text-xs text-[var(--ink-accent)] tracking-wide mb-3">
                03 · Journey &amp; Vision
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink-primary)] [text-wrap:balance] mb-4">
                An ongoing process of <span className="text-[var(--ink-accent)]">learning</span>,{' '}
                <span className="text-[var(--ink-secondary)]">experimenting</span>, and{' '}
                <span className="text-[var(--ink-accent)]">building</span>.
              </h2>
              <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                My journey isn&apos;t defined by a single language. It&apos;s an evolving path from
                CST fundamentals toward becoming an{' '}
                <span className="text-[var(--ink-accent)] font-semibold bg-[var(--surface-card-soft)] border border-[var(--border-copper)] px-1 rounded-[4px]">
                  independent developer and founder
                </span>{' '}
                who takes ideas from concept to reliable software.
              </p>
            </div>

            <div className="rounded-2xl bg-[var(--surface-card)] backdrop-blur-xl border border-[var(--border-copper)] p-5 space-y-4 shadow-[var(--shadow-card)]">
              <div>
                <p className="font-mono text-xs text-[var(--ink-accent)]">Long-Term Vision</p>
                <p className="font-display text-base font-bold text-[var(--ink-primary)] mt-1">
                  Create. Experiment. Build something meaningful.
                </p>
              </div>
              <div className="h-px bg-[var(--border-subtle)]" />
              <div className="flex items-center justify-between text-xs">
                <span className="text-[var(--ink-muted)]">Institution</span>
                <span className="font-medium text-[var(--ink-primary)]">CPI · Bangladesh</span>
              </div>
              <div className="h-px bg-[var(--border-subtle)]" />
              <div className="flex items-center justify-between text-xs">
                <span className="text-[var(--ink-muted)]">Department · Roll</span>
                <span className="font-mono font-medium text-[var(--ink-primary)] tabular-nums">
                  CST · {JASHED_PROFILE.roll}
                </span>
              </div>
            </div>
          </div>

          {/* Right Scroll-Driven Journey Timeline */}
          <div ref={containerRef} className="lg:col-span-8 relative pl-7 sm:pl-10">
            {/* Background Hairline Rail */}
            <div
              aria-hidden="true"
              className="absolute left-2 sm:left-3 top-2 bottom-2 w-px bg-[var(--border-copper)]"
            />
            {/* Scroll-Animated Progress Rail */}
            <motion.div
              style={{ scaleY: trackScaleY }}
              aria-hidden="true"
              className="absolute left-2 sm:left-3 top-2 bottom-2 w-px bg-[var(--ink-accent)] origin-top"
            />

            <div className="space-y-5">
              {JOURNEY_STEPS.map((item, idx) => {
                const isExpanded = expandedId === item.id;
                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{
                      duration: 0.4,
                      delay: idx * 0.04,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative"
                  >
                    {/* Precision Machined Square Marker on Engineering Rail */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[25px] sm:-left-[33px] top-6 w-2.5 h-2.5 rounded-[3px] border-2 transition-colors duration-200 ${
                        isExpanded
                          ? 'bg-[var(--ink-accent)] border-[var(--ink-accent)]'
                          : 'bg-[var(--surface-page)] border-[var(--ink-copper)]'
                      }`}
                    />

                    <div
                      className={`rounded-2xl backdrop-blur-xl border transition-all duration-200 ${
                        isExpanded
                          ? 'border-[var(--ink-accent)]/45 bg-[var(--surface-card-strong)] shadow-sm'
                          : 'border-[var(--border-copper)] bg-[var(--surface-card)] hover:bg-[var(--surface-card-hover)]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId((prev) => (prev === item.id ? '' : item.id))
                        }
                        aria-expanded={isExpanded}
                        className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 cursor-pointer"
                      >
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
                            <span className="font-mono font-medium text-[var(--ink-accent)]">
                              {item.phase}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{item.period}</span>
                            <span aria-hidden="true">·</span>
                            <span>{item.category}</span>
                          </div>

                          <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--ink-primary)]">
                            {item.title}
                          </h3>

                          <p className="text-xs sm:text-sm text-[var(--ink-muted)]">
                            {item.context} ·{' '}
                            <span className="font-medium text-[var(--ink-primary)]">{item.outcome}</span>
                          </p>
                        </div>

                        <ChevronDown
                          className={`w-5 h-5 text-[var(--ink-accent)]/70 shrink-0 mt-1 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180 text-[var(--ink-accent)]' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-[var(--border-subtle)] space-y-3">
                              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                                <HighlightKeywords text={item.summary} variant="light" />
                              </p>
                              <div className="flex items-start gap-2 text-xs font-mono text-[var(--ink-muted)]">
                                <Compass className="w-3.5 h-3.5 text-[var(--ink-accent)] shrink-0 mt-0.5" />
                                <span>{item.details}</span>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
