import { useEffect, useState } from 'react'
import { Route, ShieldAlert, ShieldCheck, Waves } from 'lucide-react'
import type { ChapterId, SeasonId, UndergroundNode } from '../content'
import { useWibClock, type DayPhase } from '../lib/clock'
import type { SfxKind } from '../lib/sfx'

type DioramaPalette = {
  skyTop: string
  skyMid: string
  skyLow: string
  hillFar: string
  hillNear: string
  grassTop: string
  grassMid: string
  path: string
  treeA: string
  treeB: string
  particle: string
  windowGlow: string
  soil: string
  bedrock: string
  pipe: string
  packet: string
}

const PALETTES: Record<SeasonId, DioramaPalette> = {
  spring: {
    skyTop: '#A5D8F3',
    skyMid: '#CBE9F8',
    skyLow: '#EBF5EC',
    hillFar: '#7FB483',
    hillNear: '#5B9A68',
    grassTop: '#4A8C56',
    grassMid: '#3C7546',
    path: '#DFC79F',
    treeA: '#F48FB1',
    treeB: '#F8BBD0',
    particle: '#F48FB1',
    windowGlow: '#FDE68A',
    soil: '#5E422E',
    bedrock: '#2B2523',
    pipe: '#52606D',
    packet: '#34D399',
  },
  summer: {
    skyTop: '#4DA6E8',
    skyMid: '#86C9F5',
    skyLow: '#CDEBFB',
    hillFar: '#3F8E6F',
    hillNear: '#2E7A56',
    grassTop: '#2E8B57',
    grassMid: '#236F45',
    path: '#E5CFA3',
    treeA: '#1F6F43',
    treeB: '#38A169',
    particle: '#FDE047',
    windowGlow: '#FEF08A',
    soil: '#6A4C34',
    bedrock: '#1E2A33',
    pipe: '#4E6B80',
    packet: '#38BDF8',
  },
  autumn: {
    skyTop: '#D98850',
    skyMid: '#EBB078',
    skyLow: '#F5D5A7',
    hillFar: '#9E6240',
    hillNear: '#7D4A2D',
    grassTop: '#9A6B2F',
    grassMid: '#7B5221',
    path: '#D6B892',
    treeA: '#C2410C',
    treeB: '#F59E0B',
    particle: '#EA580C',
    windowGlow: '#FBBF24',
    soil: '#573624',
    bedrock: '#281C18',
    pipe: '#6B5548',
    packet: '#FBBF24',
  },
  winter: {
    skyTop: '#0B1120',
    skyMid: '#152038',
    skyLow: '#223354',
    hillFar: '#334B6E',
    hillNear: '#4A6388',
    grassTop: '#CBD5E1',
    grassMid: '#94A3B8',
    path: '#64748B',
    treeA: '#1E3A5F',
    treeB: '#E2E8F0',
    particle: '#E2E8F0',
    windowGlow: '#FBBF24',
    soil: '#1E293B',
    bedrock: '#0F172A',
    pipe: '#475569',
    packet: '#60A5FA',
  },
}

type LandmarkDef = {
  chapter: ChapterId
  label: string
  hint: string
  x: number
}

const LANDMARKS: LandmarkDef[] = [
  { chapter: 'status', label: 'Farmhouse', hint: 'Status & Realm [1]', x: 34 },
  { chapter: 'quests', label: 'Citadel · INSW', hint: 'Quest Board [2]', x: 108 },
  { chapter: 'jobs', label: 'Guild Hall', hint: 'Save Slots & Patches [3]', x: 184 },
  { chapter: 'rucksack', label: 'Smithy', hint: 'Rucksack & Synergy [4]', x: 256 },
  { chapter: 'shipping', label: 'Shipping Bin', hint: 'Direct Dispatch [5]', x: 318 },
]

type ChamberDef = {
  id: UndergroundNode['id']
  x: number
  code: string
  label: string
  hint: string
}

const CHAMBERS: ChamberDef[] = [
  { id: 'ingress', x: 22, code: 'API', label: 'API Gate', hint: 'API Gate · Token check & Zod' },
  { id: 'queue', x: 98, code: 'QUEUE', label: 'RabbitMQ', hint: 'RabbitMQ · Outbox & Backpressure' },
  { id: 'cache', x: 174, code: 'CACHE', label: 'Redis', hint: 'Redis · Fail-open Read Shield' },
  { id: 'storage', x: 250, code: 'SQL', label: 'PostgreSQL', hint: 'PostgreSQL · The Granary Ledger' },
]

const SEASON_PARTICLES = [
  { x: 24, y: 12, delay: '0s' },
  { x: 64, y: 20, delay: '0.8s' },
  { x: 104, y: 10, delay: '1.6s' },
  { x: 142, y: 24, delay: '2.3s' },
  { x: 186, y: 14, delay: '0.4s' },
  { x: 226, y: 22, delay: '1.9s' },
  { x: 268, y: 12, delay: '2.8s' },
  { x: 308, y: 20, delay: '1.2s' },
  { x: 344, y: 15, delay: '3.2s' },
]

/** Sky tint laid over the village by Jakarta time of day. */
const PHASE_TINT: Record<DayPhase, { fill: string; opacity: number } | null> = {
  dawn: { fill: '#FDA4AF', opacity: 0.14 },
  day: null,
  dusk: { fill: '#EA580C', opacity: 0.16 },
  night: { fill: '#0B1530', opacity: 0.42 },
}

const PHASE_LABEL: Record<DayPhase, string> = {
  dawn: 'Dawn',
  day: 'Day',
  dusk: 'Dusk',
  night: 'Night',
}

/** Street lanterns along the village road; they light up at dusk and night. */
const LANTERN_X = [58, 140, 210, 280]

/** One request's trip through the underground, one caption per stop. */
const TRACE_STOPS: { x: number; caption: string }[] = [
  { x: 34, caption: 'Trace 1/4 · API gate: token checked, payload validated.' },
  { x: 110, caption: 'Trace 2/4 · Queue: slow work handed off, nobody waits for it.' },
  { x: 186, caption: 'Trace 3/4 · Cache: hot reference data served from memory.' },
  { x: 262, caption: 'Trace 4/4 · PostgreSQL: written once, inside a transaction.' },
]
const TRACE_DONE = 'Trace done · 200 OK, back up to the village.'
const TRACE_HOP_MS = 900

const WAVE_SIZE = 40
const DRAIN_STEP = 8
const DRAIN_MS = 300

function onActivateKey(event: React.KeyboardEvent, action: () => void) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    action()
  }
}

export function SeasonDiorama({
  season,
  activeChapter,
  selectedUndergroundId,
  siegeMode,
  onSelectChapter,
  onInspectUnderground,
  onToggleSiege,
  onSfx,
}: {
  season: SeasonId
  activeChapter: ChapterId
  selectedUndergroundId: UndergroundNode['id']
  siegeMode: boolean
  onSelectChapter: (chapter: ChapterId) => void
  onInspectUnderground: (nodeId: UndergroundNode['id']) => void
  onToggleSiege: () => void
  onSfx?: (kind: SfxKind) => void
}) {
  const [hoveredTip, setHoveredTip] = useState<string | null>(null)
  const [traceStep, setTraceStep] = useState<number | null>(null)
  const [queueDepth, setQueueDepth] = useState(0)
  const [parked, setParked] = useState(0)
  const clock = useWibClock()
  const p = PALETTES[season]
  const showBraziers = season === 'winter' || siegeMode
  const isNight = clock.phase === 'night'
  const lanternsLit = clock.phase === 'night' || clock.phase === 'dusk' || season === 'winter'
  const tint = PHASE_TINT[clock.phase]
  const tintOpacity = tint && season === 'winter' ? tint.opacity * 0.4 : tint?.opacity ?? 0

  // Advance the request trace one stop at a time (timer only while a trace runs).
  useEffect(() => {
    if (traceStep === null) return
    if (traceStep < TRACE_STOPS.length) onSfx?.('blip')
    const timer = window.setTimeout(() => {
      setTraceStep((step) => (step !== null && step < TRACE_STOPS.length ? step + 1 : null))
    }, TRACE_HOP_MS)
    return () => window.clearTimeout(timer)
  }, [traceStep, onSfx])

  // Queue drains on its own while there is backlog (timer only while depth > 0).
  useEffect(() => {
    if (!siegeMode || queueDepth <= 0) return
    const timer = window.setInterval(() => {
      setQueueDepth((d) => Math.max(0, d - DRAIN_STEP))
    }, DRAIN_MS)
    return () => window.clearInterval(timer)
  }, [siegeMode, queueDepth])

  // Standing down clears the drill.
  useEffect(() => {
    if (!siegeMode) {
      setQueueDepth(0)
      setParked(0)
    }
  }, [siegeMode])

  function startTrace() {
    setTraceStep(0)
  }

  function selectLandmark(chapter: ChapterId) {
    onSelectChapter(chapter)
    startTrace()
  }

  function sendWave() {
    const next = queueDepth + WAVE_SIZE
    const overflow = Math.max(0, next - 100)
    if (overflow > 0) setParked((n) => n + Math.ceil(overflow / 10))
    setQueueDepth(Math.min(100, next))
    onSfx?.('wave')
  }

  const traceCaption =
    traceStep === null
      ? null
      : traceStep < TRACE_STOPS.length
        ? TRACE_STOPS[traceStep].caption
        : TRACE_DONE

  return (
    <section
      aria-label="Interactive 4-season pixel realm and underground backend pipeline"
      className="rpg-panel overflow-hidden"
    >
      {/* Panoramic 2D Pixel Art World + Underground Backend Cutaway */}
      <div className="relative overflow-hidden border-b-2 border-rule [contain:layout_paint]">
        {/* Contextual Hover / Siege HUD Badge */}
        <div
          aria-live="polite"
          className="pointer-events-none absolute left-2.5 top-2 z-10 flex items-center gap-2"
        >
          {hoveredTip || traceCaption ? (
            <span className="rounded-pixel border border-rule-strong bg-surface/95 px-2.5 py-1 font-mono text-xs font-semibold text-ink shadow-sm">
              {hoveredTip ?? traceCaption}
            </span>
          ) : siegeMode ? (
            <span className="inline-flex items-center gap-1.5 rounded-pixel border border-amber-500/80 bg-slate-950/90 px-2.5 py-1 font-pixel text-xs text-amber-300 shadow-sm">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-amber-400 animate-flicker" />
              SIEGE DRILL · SURGE ACTIVE
            </span>
          ) : null}
        </div>

        {clock.label && !hoveredTip && !traceCaption && (
          <span className="pointer-events-none absolute right-2.5 top-2 z-10 hidden rounded-pixel border border-rule sm:block bg-surface/90 px-2 py-0.5 font-mono text-xs text-muted">
            {PHASE_LABEL[clock.phase]} · {clock.label} WIB
          </span>
        )}

        <svg
          viewBox="0 0 360 118"
          role="img"
          aria-label={`Interactive pixel art landscape in ${season} showing five village landmarks above ground and four clickable backend chambers below ground`}
          shapeRendering="crispEdges"
          className="pixel-crisp block h-auto w-full"
        >
          {/* Sky Bands */}
          <rect x="0" y="0" width="360" height="22" fill={p.skyTop} />
          <rect x="0" y="22" width="360" height="22" fill={p.skyMid} />
          <rect x="0" y="44" width="360" height="24" fill={p.skyLow} />
          {siegeMode && <rect x="0" y="0" width="360" height="68" fill="#7C2D12" opacity="0.14" />}

          {/* Sun / Moon / Stars / Drifting Clouds */}
          {season === 'winter' || isNight ? (
            <>
              {[
                { x: 28, y: 8, fill: '#F8FAFC', delay: '0s' },
                { x: 74, y: 14, fill: '#CBD5E1', delay: '0.7s' },
                { x: 142, y: 6, fill: '#F8FAFC', delay: '1.4s' },
                { x: 218, y: 11, fill: '#93C5FD', delay: '0.4s' },
                { x: 280, y: 8, fill: '#F8FAFC', delay: '1.9s' },
                { x: 326, y: 16, fill: '#CBD5E1', delay: '1.1s' },
              ].map((star) => (
                <rect
                  key={`${star.x}-${star.y}`}
                  x={star.x}
                  y={star.y}
                  width="2"
                  height="2"
                  fill={star.fill}
                  className="animate-twinkle"
                  style={{ animationDelay: star.delay }}
                />
              ))}
              {/* Pixel Crescent Moon */}
              <rect x="304" y="9" width="8" height="8" fill="#FEF08A" />
              <rect x="307" y="9" width="5" height="6" fill={p.skyTop} />
            </>
          ) : (
            <>
              {/* Pixel Sun */}
              <rect
                x="306"
                y="9"
                width="10"
                height="10"
                fill={season === 'autumn' ? '#F59E0B' : '#FDE047'}
              />
              <rect x="308" y="11" width="6" height="6" fill="#FEF9C3" />
              {/* Drifting Puffy Pixel Clouds */}
              <g className="animate-cloud">
                <rect x="44" y="11" width="22" height="5" fill="#FFFFFF" opacity="0.85" />
                <rect x="48" y="8" width="14" height="4" fill="#FFFFFF" opacity="0.85" />
              </g>
              <g className="animate-cloud" style={{ animationDelay: '-12s' }}>
                <rect x="196" y="14" width="28" height="5" fill="#FFFFFF" opacity="0.8" />
                <rect x="202" y="11" width="16" height="4" fill="#FFFFFF" opacity="0.8" />
              </g>
            </>
          )}

          {/* Far Hills */}
          <rect x="0" y="46" width="76" height="20" fill={p.hillFar} />
          <rect x="14" y="40" width="44" height="8" fill={p.hillFar} />
          <rect x="92" y="48" width="90" height="18" fill={p.hillFar} />
          <rect x="112" y="42" width="48" height="8" fill={p.hillFar} />
          <rect x="210" y="44" width="150" height="22" fill={p.hillFar} />
          <rect x="236" y="38" width="64" height="8" fill={p.hillFar} />

          {/* Near Hills */}
          <rect x="0" y="54" width="360" height="14" fill={p.hillNear} />
          <rect x="40" y="50" width="68" height="6" fill={p.hillNear} />
          <rect x="166" y="50" width="82" height="6" fill={p.hillNear} />
          <rect x="284" y="51" width="76" height="6" fill={p.hillNear} />

          {/* Surface Meadow & Village Road */}
          <rect x="0" y="64" width="360" height="10" fill={p.grassTop} />
          <rect x="0" y="74" width="360" height="5" fill={p.grassMid} />
          <rect x="16" y="70" width="328" height="4" fill={p.path} />

          {/* Seasonal Pixel Trees */}
          {[10, 68, 148, 224, 290, 344].map((tx, idx) => (
            <g key={tx}>
              <rect x={tx + 4} y="62" width="3" height="8" fill="#5C3D28" />
              <rect x={tx} y="53" width="11" height="10" fill={p.treeA} />
              <rect x={tx + 2} y="49" width="7" height="5" fill={p.treeB} />
              {idx % 2 === 0 && <rect x={tx + 1} y="55" width="3" height="3" fill={p.treeB} />}
            </g>
          ))}

          {/* === 1. FARMHOUSE (Status) x=22..52 === */}
          <g
            role="button"
            tabIndex={0}
            aria-label="Open Farmhouse: Status and Realm"
            onClick={() => selectLandmark('status')}
            onKeyDown={(e) => onActivateKey(e, () => selectLandmark('status'))}
            onMouseEnter={() => setHoveredTip('Farmhouse → Status & Realm [1]')}
            onMouseLeave={() => setHoveredTip(null)}
            onFocus={() => setHoveredTip('Farmhouse → Status & Realm [1]')}
            onBlur={() => setHoveredTip(null)}
            className="diorama-building"
          >
            {/* Chimney + Animated Rising Smoke */}
            <rect x="43" y="42" width="4" height="9" fill="#7C4D3B" />
            <rect x="44" y="38" width="3" height="3" fill="#FFFFFF" className="animate-smoke" />
            <rect
              x="45"
              y="36"
              width="2"
              height="2"
              fill="#FFFFFF"
              className="animate-smoke"
              style={{ animationDelay: '1.6s' }}
            />
            {/* Roof */}
            <rect x="23" y="48" width="26" height="3" fill="#B45309" />
            <rect x="26" y="45" width="20" height="3" fill="#C2410C" />
            <rect x="30" y="43" width="12" height="2" fill="#9A3412" />
            {season === 'winter' && <rect x="24" y="48" width="24" height="2" fill="#F1F5F9" />}
            {/* Walls */}
            <rect x="25" y="51" width="22" height="19" fill="#EFE4CE" />
            <rect x="25" y="51" width="22" height="2" fill="#C9B79C" />
            {/* Door & Warm Window */}
            <rect x="34" y="60" width="5" height="10" fill="#78350F" />
            <rect x="28" y="56" width="4" height="4" fill={p.windowGlow} />
            <rect x="41" y="56" width="4" height="4" fill={p.windowGlow} />
          </g>

          {/* === 2. STRONGHOLD CITADEL · INSW (Quests) x=88..132 === */}
          <g
            role="button"
            tabIndex={0}
            aria-label="Open Citadel: Quest Board"
            onClick={() => selectLandmark('quests')}
            onKeyDown={(e) => onActivateKey(e, () => selectLandmark('quests'))}
            onMouseEnter={() => setHoveredTip('Citadel · INSW → Quest Board [2]')}
            onMouseLeave={() => setHoveredTip(null)}
            onFocus={() => setHoveredTip('Citadel · INSW → Quest Board [2]')}
            onBlur={() => setHoveredTip(null)}
            className="diorama-building"
          >
            {/* Left & Right Castle Towers */}
            <rect x="90" y="38" width="10" height="32" fill="#64748B" />
            <rect x="120" y="38" width="10" height="32" fill="#64748B" />
            {/* Crenellations */}
            <rect x="89" y="35" width="4" height="3" fill="#94A3B8" />
            <rect x="97" y="35" width="4" height="3" fill="#94A3B8" />
            <rect x="119" y="35" width="4" height="3" fill="#94A3B8" />
            <rect x="127" y="35" width="4" height="3" fill="#94A3B8" />
            {/* Stronghold Watchtower Braziers (lit in Winter or Siege Drill) */}
            {showBraziers && (
              <>
                <rect x="93" y="32" width="4" height="3" fill="#F97316" className="animate-flicker" />
                <rect x="94" y="31" width="2" height="2" fill="#FEF08A" className="animate-flicker" />
                <rect x="123" y="32" width="4" height="3" fill="#F97316" className="animate-flicker" />
                <rect
                  x="124"
                  y="31"
                  width="2"
                  height="2"
                  fill="#FEF08A"
                  className="animate-flicker"
                  style={{ animationDelay: '0.4s' }}
                />
              </>
            )}
            {/* Center Keep */}
            <rect x="100" y="44" width="20" height="26" fill="#475569" />
            <rect x="104" y="36" width="12" height="8" fill="#64748B" />
            {/* Royal Flag (waves faster during Siege Drill) */}
            <rect x="109" y="28" width="2" height="8" fill="#E2E8F0" />
            <g className={siegeMode ? 'animate-flag-fast' : 'animate-flag'}>
              <rect x="111" y="29" width="7" height="4" fill={siegeMode ? '#DC2626' : '#2563EB'} />
              <rect x="113" y="30" width="2" height="2" fill="#FDE047" />
            </g>
            {/* Gatehouse & Portcullis (reinforces during Siege Drill) */}
            <rect x="106" y="58" width="8" height="12" fill="#1E293B" />
            <rect x="108" y="60" width="4" height="10" fill={p.windowGlow} opacity="0.85" />
            {siegeMode && (
              <>
                <rect x="107" y="58" width="1" height="11" fill="#94A3B8" />
                <rect x="110" y="58" width="1" height="11" fill="#94A3B8" />
                <rect x="113" y="58" width="1" height="11" fill="#94A3B8" />
                <rect x="106" y="61" width="8" height="1" fill="#64748B" />
                <rect x="106" y="65" width="8" height="1" fill="#64748B" />
              </>
            )}
            <rect x="93" y="46" width="4" height="5" fill={p.windowGlow} />
            <rect x="123" y="46" width="4" height="5" fill={p.windowGlow} />
          </g>

          {/* === 3. GUILD HALL (Jobs / Save Slots) x=166..204 === */}
          <g
            role="button"
            tabIndex={0}
            aria-label="Open Guild Hall: Save Slots and Career Patches"
            onClick={() => selectLandmark('jobs')}
            onKeyDown={(e) => onActivateKey(e, () => selectLandmark('jobs'))}
            onMouseEnter={() => setHoveredTip('Guild Hall → Save Slots & Patches [3]')}
            onMouseLeave={() => setHoveredTip(null)}
            onFocus={() => setHoveredTip('Guild Hall → Save Slots & Patches [3]')}
            onBlur={() => setHoveredTip(null)}
            className="diorama-building"
          >
            {/* Tall RO-style pitched roof */}
            <rect x="166" y="48" width="36" height="4" fill="#1D4ED8" />
            <rect x="170" y="44" width="28" height="4" fill="#2563EB" />
            <rect x="175" y="40" width="18" height="4" fill="#3B82F6" />
            <rect x="181" y="37" width="6" height="3" fill="#1E40AF" />
            {season === 'winter' && <rect x="168" y="48" width="32" height="2" fill="#F1F5F9" />}
            {/* Timbered Hall Body */}
            <rect x="169" y="52" width="30" height="18" fill="#F5ECD8" />
            <rect x="174" y="52" width="2" height="18" fill="#78350F" />
            <rect x="192" y="52" width="2" height="18" fill="#78350F" />
            {/* Guild Banner */}
            <rect x="182" y="53" width="4" height="7" fill="#F59E0B" />
            <rect x="181" y="61" width="6" height="9" fill="#5C3D28" />
            <rect x="171" y="57" width="3" height="4" fill={p.windowGlow} />
            <rect x="194" y="57" width="3" height="4" fill={p.windowGlow} />
          </g>

          {/* === 4. SMITHY & ARMORY (Rucksack) x=240..274 === */}
          <g
            role="button"
            tabIndex={0}
            aria-label="Open Smithy: Rucksack and Tech Synergy"
            onClick={() => selectLandmark('rucksack')}
            onKeyDown={(e) => onActivateKey(e, () => selectLandmark('rucksack'))}
            onMouseEnter={() => setHoveredTip('Smithy → Rucksack & Synergy [4]')}
            onMouseLeave={() => setHoveredTip(null)}
            onFocus={() => setHoveredTip('Smithy → Rucksack & Synergy [4]')}
            onBlur={() => setHoveredTip(null)}
            className="diorama-building"
          >
            <rect x="263" y="42" width="5" height="12" fill="#475569" />
            <rect
              x="264"
              y="38"
              width="3"
              height="3"
              fill="#CBD5E1"
              className="animate-smoke"
              style={{ animationDelay: '0.8s' }}
            />
            <rect
              x="265"
              y="35"
              width="2"
              height="2"
              fill="#E2E8F0"
              className="animate-smoke"
              style={{ animationDelay: '2.2s' }}
            />
            {/* Slanted Roof */}
            <rect x="240" y="50" width="32" height="4" fill="#78350F" />
            <rect x="243" y="47" width="26" height="3" fill="#92400E" />
            {season === 'winter' && <rect x="241" y="50" width="30" height="2" fill="#F1F5F9" />}
            {/* Stone Workshop */}
            <rect x="242" y="54" width="28" height="16" fill="#94A3B8" />
            {/* Flickering Forge Hearth */}
            <rect x="246" y="60" width="8" height="10" fill="#1E293B" />
            <rect x="248" y="63" width="4" height="5" fill="#F97316" className="animate-flicker" />
            <rect
              x="249"
              y="65"
              width="2"
              height="3"
              fill="#FDE047"
              className="animate-flicker"
              style={{ animationDelay: '0.3s' }}
            />
            {/* Tiny Pixel Anvil outside */}
            <rect x="259" y="65" width="7" height="2" fill="#1E293B" />
            <rect x="261" y="67" width="3" height="3" fill="#334155" />
          </g>

          {/* === 5. SHIPPING BIN & POST (Contact) x=306..336 === */}
          <g
            role="button"
            tabIndex={0}
            aria-label="Open Shipping Bin: Direct Contact Dispatch"
            onClick={() => selectLandmark('shipping')}
            onKeyDown={(e) => onActivateKey(e, () => selectLandmark('shipping'))}
            onMouseEnter={() => setHoveredTip('Shipping Bin → Direct Contact [5]')}
            onMouseLeave={() => setHoveredTip(null)}
            onFocus={() => setHoveredTip('Shipping Bin → Direct Contact [5]')}
            onBlur={() => setHoveredTip(null)}
            className="diorama-building"
          >
            {/* Street Lantern */}
            <rect x="307" y="54" width="2" height="16" fill="#334155" />
            <rect x="306" y="51" width="4" height="4" fill={p.windowGlow} className="animate-flicker" />
            {/* Harvest Moon Wooden Shipping Bin */}
            <rect x="313" y="60" width="16" height="10" fill="#92400E" />
            <rect x="314" y="61" width="14" height="3" fill="#B45309" />
            <rect x="313" y="64" width="16" height="1" fill="#5C3D28" />
            <rect x="319" y="62" width="4" height="2" fill="#FDE047" />
            {/* Pixel Mailbox */}
            <rect x="331" y="62" width="2" height="8" fill="#5C3D28" />
            <rect x="329" y="57" width="6" height="5" fill="#DC2626" />
            <rect x="334" y="58" width="2" height="2" fill="#FEF08A" />
          </g>

          {/* Time-of-day tint (Jakarta time) — never blocks clicks */}
          {tint && (
            <rect
              x="0"
              y="0"
              width="360"
              height="79"
              fill={tint.fill}
              opacity={tintOpacity}
              pointerEvents="none"
            />
          )}

          {/* Street lanterns: lit at dusk, night and all winter */}
          {LANTERN_X.map((lx) => (
            <g key={lx} pointerEvents="none">
              {lanternsLit && (
                <rect x={lx - 3} y="52" width="7" height="7" fill={p.windowGlow} opacity="0.3" />
              )}
              <rect x={lx} y="57" width="1" height="13" fill="#334155" />
              <rect
                x={lx - 1}
                y="54"
                width="3"
                height="3"
                fill={lanternsLit ? p.windowGlow : '#64748B'}
                className={lanternsLit ? 'animate-flicker' : undefined}
              />
            </g>
          ))}

          {/* Active Landmark Pixel Beacon (bobbing gently) */}
          {LANDMARKS.map((lm) =>
            lm.chapter === activeChapter ? (
              <g key={lm.chapter} className="animate-beacon">
                <rect x={lm.x} y="21" width="6" height="6" fill={p.packet} />
                <rect x={lm.x + 1} y="27" width="4" height="2" fill={p.packet} />
                <rect x={lm.x + 2} y="29" width="2" height="2" fill={p.packet} />
              </g>
            ) : null,
          )}

          {/* Seasonal Ambient Particles */}
          {SEASON_PARTICLES.map((pt, idx) => (
            <rect
              key={`${pt.x}-${idx}`}
              x={pt.x}
              y={pt.y}
              width="2"
              height="2"
              fill={p.particle}
              className={season === 'summer' ? 'animate-summer-glow' : 'animate-drift'}
              style={{ animationDelay: pt.delay }}
            />
          ))}

          {/* === UNDERGROUND BACKEND INFRASTRUCTURE CUTAWAY (y=79..118) === */}
          <rect x="0" y="79" width="360" height="7" fill={p.soil} />
          <rect x="0" y="86" width="360" height="32" fill={p.bedrock} />

          {/* Underground Conduit Pipes */}
          <rect x="26" y="99" width="308" height="3" fill={p.pipe} />
          {/* Vertical Risers connecting underground backend to the village above */}
          {[36, 110, 186, 262, 320].map((rx, idx) => (
            <g key={rx}>
              <rect x={rx} y="79" width="2" height="20" fill={p.pipe} />
              <rect
                x={rx}
                y="84"
                width="2"
                height="4"
                fill={siegeMode && idx < 2 ? '#F59E0B' : p.packet}
                className="animate-riser"
                style={{ animationDelay: `${idx * 0.35}s` }}
              />
            </g>
          ))}

          {/* Flowing Backend Data Packets (Peacetime vs Stronghold Siege Surge!) */}
          {siegeMode ? (
            <>
              {/* High-frequency amber burst flooding into API & absorbed by RabbitMQ Queue */}
              <rect x="44" y="99" width="6" height="3" fill="#F59E0B" className="animate-packet-surge" />
              <rect
                x="44"
                y="99"
                width="6"
                height="3"
                fill="#F97316"
                className="animate-packet-surge"
                style={{ animationDelay: '0.3s' }}
              />
              <rect
                x="44"
                y="99"
                width="6"
                height="3"
                fill="#FDE047"
                className="animate-packet-surge"
                style={{ animationDelay: '0.6s' }}
              />
              {/* Controlled paced flow from Queue -> Cache -> SQL (Granary protected!) */}
              <rect
                x="126"
                y="99"
                width="5"
                height="3"
                fill="#38BDF8"
                className="animate-packet"
                style={{ animationDelay: '0.2s' }}
              />
              <rect
                x="202"
                y="99"
                width="5"
                height="3"
                fill="#34D399"
                className="animate-packet"
                style={{ animationDelay: '1.1s' }}
              />
            </>
          ) : (
            <>
              <rect x="44" y="99" width="5" height="3" fill={p.packet} className="animate-packet" />
              <rect
                x="126"
                y="99"
                width="5"
                height="3"
                fill={p.packet}
                className="animate-packet"
                style={{ animationDelay: '0.85s' }}
              />
              <rect
                x="202"
                y="99"
                width="5"
                height="3"
                fill={p.packet}
                className="animate-packet"
                style={{ animationDelay: '1.7s' }}
              />
            </>
          )}

          {/* Request tracer packet: hops chamber to chamber */}
          {traceStep !== null && traceStep < TRACE_STOPS.length && (
            <g
              pointerEvents="none"
              className="trace-packet"
              style={{ transform: `translateX(${TRACE_STOPS[traceStep].x}px)` }}
            >
              <rect x="-3" y="96" width="8" height="8" fill="#FDE047" opacity="0.35" />
              <rect x="-1" y="98" width="4" height="4" fill="#FDE047" />
            </g>
          )}

          {/* 4 Clickable Underground Backend Chambers (2-way synced with StatusChapter!) */}
          {CHAMBERS.map((node) => {
            const isSelected = activeChapter === 'status' && selectedUndergroundId === node.id
            const ledColor =
              siegeMode && node.id === 'ingress'
                ? '#F97316'
                : siegeMode && node.id === 'queue'
                  ? '#FBBF24'
                  : siegeMode && node.id === 'storage'
                    ? '#34D399'
                    : p.packet

            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`Inspect underground chamber ${node.code}: ${node.hint}`}
                onClick={() => onInspectUnderground(node.id)}
                onKeyDown={(e) => onActivateKey(e, () => onInspectUnderground(node.id))}
                onMouseEnter={() => setHoveredTip(`Underground ${node.code} → ${node.hint}`)}
                onMouseLeave={() => setHoveredTip(null)}
                onFocus={() => setHoveredTip(`Underground ${node.code} → ${node.hint}`)}
                onBlur={() => setHoveredTip(null)}
                className="diorama-chamber"
              >
                <rect
                  x={node.x - 1}
                  y="92"
                  width="32"
                  height="17"
                  fill={isSelected ? p.packet : '#0F172A'}
                />
                <rect x={node.x} y="93" width="30" height="15" fill="#1E293B" />
                {/* Status LED */}
                <rect
                  x={node.x + 3}
                  y="96"
                  width="3"
                  height="3"
                  fill={ledColor}
                  className={siegeMode && (node.id === 'ingress' || node.id === 'queue') ? 'animate-flicker' : undefined}
                />
                {/* Queue Depth Meter during Siege Drill */}
                {siegeMode && node.id === 'queue' ? (
                  <>
                    <rect x={node.x + 8} y="96" width="18" height="2" fill="#334155" />
                    <rect
                      x={node.x + 8}
                      y="96"
                      width={Math.max(1, Math.round((18 * queueDepth) / 100))}
                      height="2"
                      fill={queueDepth >= 100 ? '#EF4444' : '#F59E0B'}
                    />
                    <rect
                      x={node.x + 8}
                      y="100"
                      width={Math.min(18, parked * 2)}
                      height="2"
                      fill="#FDE047"
                    />
                  </>
                ) : (
                  <>
                    <rect x={node.x + 8} y="96" width="16" height="2" fill="#94A3B8" />
                    <rect x={node.x + 8} y="100" width="10" height="2" fill="#64748B" />
                  </>
                )}
                {/* Tiny Pixel Micro-Label Bar */}
                <rect
                  x={node.x + 3}
                  y="104"
                  width="24"
                  height="2"
                  fill={isSelected ? p.packet : '#334155'}
                />
              </g>
            )
          })}

          {/* Right Bedrock Telemetry Chip (Granary / System Health) */}
          <g
            role="button"
            tabIndex={0}
            aria-label={siegeMode ? 'Stop siege traffic drill' : 'Run Stronghold siege traffic drill'}
            onClick={onToggleSiege}
            onKeyDown={(e) => onActivateKey(e, onToggleSiege)}
            onMouseEnter={() =>
              setHoveredTip(
                siegeMode
                  ? 'Click to stand down Siege Drill'
                  : 'Click to run Stronghold Siege Traffic Drill',
              )
            }
            onMouseLeave={() => setHoveredTip(null)}
            className="diorama-chamber"
          >
            <rect x="306" y="93" width="38" height="15" fill="#0F172A" />
            <rect
              x="309"
              y="97"
              width="4"
              height="4"
              fill={siegeMode ? '#F59E0B' : '#34D399'}
              className={siegeMode ? 'animate-flicker' : undefined}
            />
            <rect x="316" y="97" width="22" height="2" fill={siegeMode ? '#FDE047' : '#94A3B8'} />
            <rect x="316" y="101" width="16" height="2" fill="#64748B" />
          </g>
        </svg>
      </div>

      {/* Underground Pipeline Control & Stronghold Siege Drill Bar (distinct from 5-chapter tabs below) */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-surface px-3 py-2 sm:px-4 sm:py-2.5">
        <div className="flex min-w-0 items-center gap-2 font-mono text-xs">
          <button
            type="button"
            aria-pressed={siegeMode}
            onClick={onToggleSiege}
            className={`inline-flex min-h-[34px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-pixel border-2 px-2.5 py-1 font-pixel text-xs transition-colors ${
              siegeMode
                ? 'border-accent2 bg-accent2/15 text-accent2'
                : 'border-rule-strong bg-elevated text-ink hover:border-accent hover:text-accent'
            }`}
          >
            {siegeMode ? (
              <ShieldAlert size={13} aria-hidden="true" />
            ) : (
              <ShieldCheck size={13} aria-hidden="true" />
            )}
            <span>{siegeMode ? 'Stand Down' : 'Siege Drill'}</span>
          </button>

          {siegeMode ? (
            <button
              type="button"
              onClick={sendWave}
              className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-pixel border-2 border-rule-strong bg-elevated px-2.5 py-1 font-pixel text-xs text-ink hover:border-accent hover:text-accent"
            >
              <Waves size={13} aria-hidden="true" />
              <span>Send wave</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={startTrace}
              className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-pixel border-2 border-rule-strong bg-elevated px-2.5 py-1 font-pixel text-xs text-ink hover:border-accent hover:text-accent"
            >
              <Route size={13} aria-hidden="true" />
              <span>Trace request</span>
            </button>
          )}

          <p className="truncate text-muted" aria-live="polite">
            {siegeMode ? (
              <span className="font-semibold text-accent2">
                Queue {queueDepth}% · Parked {parked} · Granary calm
              </span>
            ) : (
              <>
                <span className="font-pixel uppercase text-accent">UNDERGROUND:</span>{' '}
                <span className="hidden xl:inline">Inspect live backend pipeline</span>
                <span className="xl:hidden">Backend pipeline</span>
              </>
            )}
          </p>
        </div>

        {/* 4 Underground Infrastructure Chamber Controls (synced with bedrock SVG & StatusChapter) */}
        <div
          role="group"
          aria-label="Inspect underground backend chambers"
          className="hidden items-center gap-1 md:flex"
        >
          {CHAMBERS.map((node, idx) => {
            const isSelected = activeChapter === 'status' && selectedUndergroundId === node.id
            const dotClass = siegeMode
              ? node.id === 'ingress' || node.id === 'queue'
                ? 'bg-amber-500 animate-flicker'
                : node.id === 'cache'
                  ? 'bg-sky-400'
                  : 'bg-emerald-500'
              : isSelected
                ? 'bg-accent-ink'
                : 'bg-status'

            return (
              <div key={node.id} className="flex items-center gap-1">
                {idx > 0 && (
                  <span aria-hidden="true" className="font-mono text-xs text-muted">
                    →
                  </span>
                )}
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onInspectUnderground(node.id)}
                  onMouseEnter={() => setHoveredTip(`Underground ${node.code} → ${node.hint}`)}
                  onMouseLeave={() => setHoveredTip(null)}
                  className={`inline-flex min-h-[34px] items-center gap-1.5 whitespace-nowrap rounded-pixel border-2 px-2.5 py-1 font-mono text-xs transition-colors duration-150 ${
                    isSelected
                      ? 'border-accent bg-accent-solid font-semibold text-accent-ink'
                      : 'border-rule bg-elevated text-ink hover:border-accent hover:text-accent'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 shrink-0 rounded-full ${dotClass}`}
                  />
                  <span>{node.label}</span>
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
