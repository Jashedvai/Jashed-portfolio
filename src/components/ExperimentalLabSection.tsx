import { motion } from 'motion/react';
import { EXPERIMENTAL_IDEAS } from '../data/portfolioData';
import { playHoverTick } from '../utils/soundEffects';

export function ExperimentalLabSection() {
  return (
    <section className="py-16 lg:py-20 bg-[var(--surface-page)] border-b border-[var(--border-subtle)]">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
        >
          <div>
            <p className="font-mono text-xs text-[var(--ink-accent)] tracking-wide mb-2">
              Experimental Lab &amp; Research Concepts
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
              Smaller explorations beyond conventional coursework
            </h2>
          </div>
          <p className="text-xs text-[var(--ink-muted)] max-w-xs">
            Early prototypes and architectural concepts—kept separate from primary software
            releases.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {EXPERIMENTAL_IDEAS.map((idea, idx) => (
            <motion.div
              key={idea.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.36,
                delay: Math.min(idx * 0.05, 0.25),
                ease: [0.16, 1, 0.3, 1],
              }}
              onMouseEnter={playHoverTick}
              className="rounded-2xl bg-[var(--surface-card)] backdrop-blur-xl border border-[var(--border-copper)] p-5 space-y-2.5 hover:bg-[var(--surface-card-hover)] hover:border-[var(--ink-accent)]/50 transition-all shadow-[var(--shadow-card)]"
            >
              <div className="flex items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
                <span className="font-mono text-[var(--ink-accent)] tabular-nums">
                  0{idx + 1} · {idea.stage}
                </span>
                <span className="truncate font-mono text-[11px]">{idea.focus}</span>
              </div>
              <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">{idea.title}</h3>
              <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                {idea.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
