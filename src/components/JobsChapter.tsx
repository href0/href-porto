import { Fragment, useRef, useState } from 'react'
import { CornerDownLeft, Play } from 'lucide-react'
import {
  computePlayTime,
  experience,
  periodEndLabel,
  type ExperienceItem,
  type FlowColumn,
} from '../content'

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

function ConceptualFlow({ title, columns }: { title: string; columns: FlowColumn[] }) {
  return (
    <div className="mt-4 rounded-pixel border border-rule-strong bg-surface p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-pixel text-xs uppercase text-accent">{title}</p>
        <span className="font-mono text-[11px] text-muted">Conceptual data flow</span>
      </div>
      <div className="mt-3 flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-0">
        {columns.map((col, colIdx) => (
          <Fragment key={colIdx}>
            {colIdx > 0 && (
              <div
                aria-hidden="true"
                className="flex items-center justify-center sm:w-7 sm:shrink-0"
              >
                <svg
                  viewBox="0 0 28 12"
                  className="hidden h-3 w-7 text-accent sm:block"
                  fill="none"
                >
                  <line
                    x1="1"
                    y1="6"
                    x2="23"
                    y2="6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    className="animate-blueprint-dash"
                  />
                  <polygon points="22,3 27,6 22,9" fill="currentColor" />
                </svg>
                <span className="font-mono text-xs text-accent sm:hidden">↓</span>
              </div>
            )}
            <div className="flex flex-1 flex-row flex-wrap gap-1.5 sm:flex-col">
              {col.nodes.map((node) => (
                <div
                  key={node}
                  className={`flex-1 rounded-pixel border-2 px-2.5 py-1.5 text-center font-mono text-xs font-medium leading-tight ${
                    col.key
                      ? 'border-accent bg-accent/10 font-semibold text-accent'
                      : 'border-rule bg-elevated text-ink'
                  }`}
                >
                  {node}
                </div>
              ))}
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  )
}

function LoadedPatchCard({
  job,
  onInspectTool,
  readoutRef,
  onEscapeBack,
}: {
  job: ExperienceItem
  onInspectTool: (tool: string) => void
  readoutRef?: React.RefObject<HTMLDivElement | null>
  onEscapeBack?: () => void
}) {
  return (
    <article
      ref={readoutRef}
      tabIndex={-1}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && onEscapeBack) {
          event.preventDefault()
          onEscapeBack()
        }
      }}
      className="rpg-slot p-4 focus-visible:outline-none sm:p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-rule pb-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-pixel border border-accent bg-surface px-2 py-0.5 font-pixel text-xs text-accent">
              SLOT {job.slotNumber} · PATCH {job.patch}
            </span>
            <span className="font-mono text-xs text-muted">{job.jobTier}</span>
            {job.current && (
              <span className="inline-flex items-center gap-1 rounded-pixel border border-status/50 bg-status/10 px-2 py-0.5 font-pixel text-xs text-status">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-status" />
                CONTINUE
              </span>
            )}
          </div>
          <h3 className="mt-2 text-lg font-bold text-ink">
            {job.role} — {job.company}
          </h3>
        </div>
        <span className="font-mono text-xs tabular-nums text-muted">{job.period}</span>
      </div>

      {/* Guild-Save 3-Fact Summary Strip */}
      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
        <div className="rounded-pixel border border-rule bg-surface px-3 py-2">
          <span className="block font-pixel text-[11px] uppercase text-muted">Period</span>
          <span className="mt-0.5 block font-mono text-xs font-semibold tabular-nums text-ink">
            {job.period}
          </span>
        </div>
        <div className="rounded-pixel border border-rule bg-surface px-3 py-2">
          <span className="block font-pixel text-[11px] uppercase text-muted">Play Time</span>
          <span className="mt-0.5 block font-mono text-xs font-semibold tabular-nums text-accent">
            {computePlayTime(job.period)} in role
          </span>
        </div>
        <div className="rounded-pixel border border-rule bg-surface px-3 py-2">
          <span className="block font-pixel text-[11px] uppercase text-muted">Domain</span>
          <span className="mt-0.5 block truncate font-mono text-xs font-semibold text-ink">
            {job.shortOrg}
          </span>
        </div>
      </div>

      <p className="mt-3 font-mono text-xs text-secondary">{job.project}</p>

      {/* Conceptual System Data Flow (sanitized) */}
      <ConceptualFlow title={job.flowTitle} columns={job.flow} />

      {/* Dota-style Career Patch Notes */}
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
  )
}

export function JobsChapter({
  selectedJobId,
  onSelectJob,
  onInspectTool,
}: JobsChapterProps) {
  const [showAllPatches, setShowAllPatches] = useState(false)
  const slotRefs = useRef<Array<HTMLButtonElement | null>>([])
  const readoutRef = useRef<HTMLDivElement>(null)

  const activeIndex = Math.max(
    0,
    experience.findIndex((item) => item.id === selectedJobId),
  )
  const activeJob = experience[activeIndex] ?? experience[0]
  const displayedJobs = showAllPatches ? experience : [activeJob]

  function handleSlotKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, idx: number) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault()
      const nextIdx = (idx + 1) % experience.length
      setShowAllPatches(false)
      onSelectJob(experience[nextIdx].id)
      slotRefs.current[nextIdx]?.focus()
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault()
      const prevIdx = (idx - 1 + experience.length) % experience.length
      setShowAllPatches(false)
      onSelectJob(experience[prevIdx].id)
      slotRefs.current[prevIdx]?.focus()
    } else if (event.key === 'Enter') {
      event.preventDefault()
      setShowAllPatches(false)
      onSelectJob(experience[idx].id)
      readoutRef.current?.focus({ preventScroll: false })
    }
  }

  return (
    <div className="space-y-5">
      {/* Chapter Header */}
      <div className="flex flex-col justify-between gap-3 border-b-2 border-rule pb-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-pixel text-xs uppercase text-accent">
            CHAPTER III · GUILD HALL &amp; SAVE FILES
          </p>
          <h2 className="mt-1.5 text-2xl font-bold text-ink">
            Five save files, one class: backend.
          </h2>
          <p className="mt-1 text-xs text-secondary">
            From hospital IT support to national platforms, one job change at a time. Use <kbd className="rounded border border-rule bg-elevated px-1 font-mono">↑</kbd>{' '}
            <kbd className="rounded border border-rule bg-elevated px-1 font-mono">↓</kbd> to
            select a slot and <kbd className="rounded border border-rule bg-elevated px-1 font-mono">Enter</kbd> to
            inspect its patch log.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAllPatches((prev) => !prev)}
          className="rpg-btn inline-flex min-h-[40px] shrink-0 self-start items-center bg-elevated px-3 font-mono text-xs font-semibold text-ink hover:border-accent hover:text-accent sm:self-auto"
        >
          {showAllPatches ? 'Focus selected slot' : 'Expand all 5 saves'}
        </button>
      </div>

      {/* PS1-Inspired Save File Slots (adopted from Guild Save, newest first) */}
      <div>
        <div className="flex items-center justify-between gap-2 font-pixel text-xs uppercase text-muted">
          <span>Select a Save File (Newest First)</span>
          <span className="hidden font-mono normal-case sm:inline">
            Play time computed from real tenure
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Career save file slots"
          className="mt-2.5 grid grid-cols-1 gap-2"
        >
          {experience.map((job, idx) => {
            const isSelected = !showAllPatches && job.id === activeJob.id
            const playDuration = computePlayTime(job.period)
            return (
              <button
                key={job.id}
                ref={(el) => {
                  slotRefs.current[idx] = el
                }}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setShowAllPatches(false)
                  onSelectJob(job.id)
                }}
                onKeyDown={(e) => handleSlotKeyDown(e, idx)}
                className={`group flex min-h-[64px] w-full flex-col justify-between gap-2 rounded-pixel border-2 px-3.5 py-2.5 text-left transition-all duration-150 sm:flex-row sm:items-center ${
                  isSelected
                    ? 'border-accent bg-accent-solid text-accent-ink shadow-sm'
                    : job.current
                      ? 'border-accent/60 bg-elevated text-ink hover:border-accent'
                      : 'border-rule bg-elevated/75 text-ink hover:border-accent'
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-pixel border font-pixel text-xs ${
                      isSelected
                        ? 'border-white/30 bg-black/20 text-accent-ink'
                        : 'border-rule-strong bg-surface text-accent2'
                    }`}
                  >
                    S{job.slotNumber}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold leading-snug">{job.shortOrg}</span>
                      <span
                        className={`font-mono text-xs ${
                          isSelected ? 'opacity-85' : 'text-muted'
                        }`}
                      >
                        {job.patch}
                      </span>
                    </div>
                    <p
                      className={`truncate font-mono text-xs ${
                        isSelected ? 'opacity-90' : 'text-secondary'
                      }`}
                    >
                      {job.role} · {job.jobTier}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-end sm:gap-0.5">
                  <span
                    className={`inline-flex items-center gap-1 font-pixel text-xs ${
                      isSelected
                        ? 'text-accent-ink'
                        : job.current
                          ? 'text-accent'
                          : 'text-ink'
                    }`}
                  >
                    {job.current ? (
                      <>
                        <span>Continue</span>
                        <Play size={11} aria-hidden="true" className="fill-current" />
                      </>
                    ) : (
                      <span>{periodEndLabel(job.period)}</span>
                    )}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-mono text-xs tabular-nums ${
                      isSelected ? 'opacity-85' : 'text-muted'
                    }`}
                  >
                    <span>Play {playDuration}</span>
                    {isSelected && <CornerDownLeft size={11} aria-hidden="true" />}
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Loaded Save Slot & Patch Notes */}
      <div className="space-y-4">
        {displayedJobs.map((job) => (
          <LoadedPatchCard
            key={job.id}
            job={job}
            onInspectTool={onInspectTool}
            readoutRef={!showAllPatches ? readoutRef : undefined}
            onEscapeBack={
              !showAllPatches ? () => slotRefs.current[activeIndex]?.focus() : undefined
            }
          />
        ))}
      </div>
    </div>
  )
}
