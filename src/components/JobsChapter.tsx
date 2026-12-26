import { useState } from 'react'
import { experience } from '../content'

type JobsChapterProps = {
  selectedJobId: string
  onSelectJob: (id: string) => void
  onInspectTool: (tool: string) => void
}

const PATCH_TAG_STYLE: Record<'NEW' | 'OPT' | 'INT' | 'OPS', string> = {
  NEW: 'border-accent/50 bg-accent/10 text-accent',
  INT: 'border-accent2/50 bg-accent2/10 text-accent2',
  OPT: 'border-status/50 bg-status/10 text-status',
  OPS: 'border-rule-strong bg-elevated text-secondary',
}

export function JobsChapter({
  selectedJobId,
  onSelectJob,
  onInspectTool,
}: JobsChapterProps) {
  const [showAllPatches, setShowAllPatches] = useState(false)

  // Chronological left-to-right for RO Job Progression tree (Novice -> Lead)
  const chronological = [...experience].reverse()
  const activeJob =
    experience.find((item) => item.id === selectedJobId) ?? experience[0]

  const displayedJobs = showAllPatches ? experience : [activeJob]

  return (
    <div className="space-y-5">
      {/* Chapter Header */}
      <div className="flex flex-col justify-between gap-3 border-b-2 border-rule pb-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-pixel text-xs uppercase text-accent">
            CHAPTER III · GUILD HALL &amp; PATCH LOG
          </p>
          <h2 className="mt-1.5 text-2xl font-bold text-ink">
            Job progression &amp; career patch notes.
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setShowAllPatches((prev) => !prev)}
          className="rpg-btn inline-flex min-h-[40px] self-start items-center bg-elevated px-3 font-mono text-xs font-semibold text-ink hover:border-accent hover:text-accent sm:self-auto"
        >
          {showAllPatches ? 'Focus selected patch' : 'Show all 5 patches'}
        </button>
      </div>

      {/* Ragnarok Online-style Job Change Tree (Novice -> Lead) */}
      <div>
        <p className="font-pixel text-xs uppercase text-muted">
          Job Change Tree (2019 → Present)
        </p>
        <div
          role="tablist"
          aria-label="Career job progression"
          className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-5"
        >
          {chronological.map((job, idx) => {
            const isSelected = !showAllPatches && job.id === activeJob.id
            return (
              <button
                key={job.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setShowAllPatches(false)
                  onSelectJob(job.id)
                }}
                className={`relative flex min-h-[76px] flex-col items-start justify-between rounded-pixel border-2 p-2.5 text-left transition-colors duration-150 ${
                  isSelected
                    ? 'border-accent bg-accent-solid text-accent-ink'
                    : 'border-rule bg-elevated text-ink hover:border-accent'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-1 font-pixel text-xs">
                  <span className={isSelected ? 'opacity-90' : 'text-accent2'}>
                    LV.{idx + 1}
                  </span>
                  <span className={`font-mono text-xs ${isSelected ? 'opacity-85' : 'text-muted'}`}>
                    {job.patch}
                  </span>
                </div>
                <div className="mt-1.5">
                  <span className="block text-xs font-bold leading-snug">
                    {job.shortOrg}
                  </span>
                  <span
                    className={`block font-mono text-xs ${
                      isSelected ? 'opacity-85' : 'text-muted'
                    }`}
                  >
                    {job.role}
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Dota-style Career Patch Notes */}
      <div className="space-y-4">
        {displayedJobs.map((job) => (
          <article
            key={job.id}
            className="rpg-slot p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-rule pb-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-pixel border border-accent bg-surface px-2 py-0.5 font-pixel text-xs text-accent">
                    PATCH {job.patch}
                  </span>
                  <span className="font-mono text-xs text-muted">{job.jobTier}</span>
                  {job.current && (
                    <span className="inline-flex items-center gap-1 rounded-pixel border border-status/50 bg-status/10 px-2 py-0.5 font-pixel text-xs text-status">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-status" />
                      ACTIVE
                    </span>
                  )}
                </div>
                <h3 className="mt-2 text-lg font-bold text-ink">
                  {job.role} — {job.company}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-secondary">{job.project}</p>
              </div>
              <span className="font-mono text-xs tabular-nums text-muted">{job.period}</span>
            </div>

            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-secondary">
              {job.highlights.map((entry) => (
                <li key={entry.text} className="flex items-start gap-2.5">
                  <span
                    className={`mt-0.5 shrink-0 rounded-pixel border px-1.5 py-0.5 font-mono text-xs font-semibold ${PATCH_TAG_STYLE[entry.tag]}`}
                  >
                    {entry.tag}
                  </span>
                  <span>{entry.text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-rule pt-3">
              <span className="mr-1 font-mono text-xs text-muted">Equipped:</span>
              {job.tech.map((tech) => (
                <button
                  key={tech}
                  type="button"
                  onClick={() => onInspectTool(tech)}
                  className="inline-flex min-h-[32px] items-center rounded-pixel border border-rule-strong bg-surface px-2.5 py-1 font-mono text-xs text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  {tech}
                </button>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
