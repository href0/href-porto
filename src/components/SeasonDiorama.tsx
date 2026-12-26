import { CHAPTERS, type ChapterId, type SeasonId } from '../content'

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
  x: number
}

const LANDMARKS: LandmarkDef[] = [
  { chapter: 'status', label: 'Farmhouse', x: 34 },
  { chapter: 'quests', label: 'Citadel · INSW', x: 108 },
  { chapter: 'jobs', label: 'Guild Hall', x: 184 },
  { chapter: 'rucksack', label: 'Smithy', x: 256 },
  { chapter: 'shipping', label: 'Shipping Bin', x: 318 },
]

export function SeasonDiorama({
  season,
  activeChapter,
  onSelectChapter,
}: {
  season: SeasonId
  activeChapter: ChapterId
  onSelectChapter: (chapter: ChapterId) => void
}) {
  const p = PALETTES[season]

  return (
    <section
      aria-label="Interactive 4-season pixel realm and underground backend pipeline"
      className="rpg-panel overflow-hidden"
    >
      {/* Panoramic 2D Pixel Art World + Underground Backend Cutaway */}
      <div className="relative overflow-hidden border-b-2 border-rule">
        <svg
          viewBox="0 0 360 112"
          role="img"
          aria-label={`Pixel art landscape in ${season} showing five village landmarks above ground and the backend pipeline flowing below ground`}
          shapeRendering="crispEdges"
          className="pixel-crisp block h-auto w-full"
        >
          {/* Sky Bands */}
          <rect x="0" y="0" width="360" height="22" fill={p.skyTop} />
          <rect x="0" y="22" width="360" height="22" fill={p.skyMid} />
          <rect x="0" y="44" width="360" height="24" fill={p.skyLow} />

          {/* Sun / Moon / Stars */}
          {season === 'winter' ? (
            <>
              <rect x="28" y="8" width="2" height="2" fill="#F8FAFC" />
              <rect x="74" y="14" width="2" height="2" fill="#CBD5E1" />
              <rect x="142" y="6" width="2" height="2" fill="#F8FAFC" />
              <rect x="218" y="11" width="2" height="2" fill="#93C5FD" />
              <rect x="280" y="8" width="2" height="2" fill="#F8FAFC" />
              <rect x="326" y="16" width="2" height="2" fill="#CBD5E1" />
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
              {/* Puffy Pixel Clouds */}
              <rect x="44" y="11" width="22" height="5" fill="#FFFFFF" opacity="0.85" />
              <rect x="48" y="8" width="14" height="4" fill="#FFFFFF" opacity="0.85" />
              <rect x="196" y="14" width="28" height="5" fill="#FFFFFF" opacity="0.8" />
              <rect x="202" y="11" width="16" height="4" fill="#FFFFFF" opacity="0.8" />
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
            onClick={() => onSelectChapter('status')}
            className="cursor-pointer"
          >
            {/* Chimney */}
            <rect x="43" y="42" width="4" height="9" fill="#7C4D3B" />
            <rect x="44" y="38" width="3" height="3" fill="#FFFFFF" opacity="0.65" />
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

          {/* === 2. CITADEL · INSW (Quests) x=88..132 === */}
          <g
            onClick={() => onSelectChapter('quests')}
            className="cursor-pointer"
          >
            {/* Left & Right Towers */}
            <rect x="90" y="38" width="10" height="32" fill="#64748B" />
            <rect x="120" y="38" width="10" height="32" fill="#64748B" />
            {/* Crenellations */}
            <rect x="89" y="35" width="4" height="3" fill="#94A3B8" />
            <rect x="97" y="35" width="4" height="3" fill="#94A3B8" />
            <rect x="119" y="35" width="4" height="3" fill="#94A3B8" />
            <rect x="127" y="35" width="4" height="3" fill="#94A3B8" />
            {/* Center Keep */}
            <rect x="100" y="44" width="20" height="26" fill="#475569" />
            <rect x="104" y="36" width="12" height="8" fill="#64748B" />
            {/* Royal Flag */}
            <rect x="109" y="28" width="2" height="8" fill="#E2E8F0" />
            <rect x="111" y="29" width="7" height="4" fill="#2563EB" />
            {/* Glowing Arched Gate & Windows */}
            <rect x="106" y="58" width="8" height="12" fill="#1E293B" />
            <rect x="108" y="60" width="4" height="10" fill={p.windowGlow} opacity="0.85" />
            <rect x="93" y="46" width="4" height="5" fill={p.windowGlow} />
            <rect x="123" y="46" width="4" height="5" fill={p.windowGlow} />
          </g>

          {/* === 3. GUILD HALL (Jobs / RO) x=166..204 === */}
          <g
            onClick={() => onSelectChapter('jobs')}
            className="cursor-pointer"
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

          {/* === 4. SMITHY & TOOL SHED (Rucksack) x=240..274 === */}
          <g
            onClick={() => onSelectChapter('rucksack')}
            className="cursor-pointer"
          >
            <rect x="263" y="42" width="5" height="12" fill="#475569" />
            <rect x="264" y="38" width="3" height="3" fill="#CBD5E1" opacity="0.7" />
            {/* Slanted Roof */}
            <rect x="240" y="50" width="32" height="4" fill="#78350F" />
            <rect x="243" y="47" width="26" height="3" fill="#92400E" />
            {season === 'winter' && <rect x="241" y="50" width="30" height="2" fill="#F1F5F9" />}
            {/* Stone Workshop */}
            <rect x="242" y="54" width="28" height="16" fill="#94A3B8" />
            {/* Glowing Forge Hearth */}
            <rect x="246" y="60" width="8" height="10" fill="#1E293B" />
            <rect x="248" y="63" width="4" height="5" fill="#F97316" />
            <rect x="249" y="65" width="2" height="3" fill="#FDE047" />
            {/* Tiny Pixel Anvil outside */}
            <rect x="259" y="65" width="7" height="2" fill="#1E293B" />
            <rect x="261" y="67" width="3" height="3" fill="#334155" />
          </g>

          {/* === 5. SHIPPING BIN & POST (Contact) x=306..332 === */}
          <g
            onClick={() => onSelectChapter('shipping')}
            className="cursor-pointer"
          >
            {/* Street Lantern */}
            <rect x="307" y="54" width="2" height="16" fill="#334155" />
            <rect x="306" y="51" width="4" height="4" fill={p.windowGlow} />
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

          {/* Active Landmark Pixel Beacon */}
          {LANDMARKS.map((lm) =>
            lm.chapter === activeChapter ? (
              <g key={lm.chapter}>
                <rect x={lm.x} y="24" width="6" height="6" fill={p.packet} />
                <rect x={lm.x + 1} y="30" width="4" height="2" fill={p.packet} />
                <rect x={lm.x + 2} y="32" width="2" height="2" fill={p.packet} />
              </g>
            ) : null,
          )}

          {/* Subtle Seasonal Particles */}
          {[56, 134, 212, 276, 338].map((px, idx) => (
            <rect
              key={px}
              x={px}
              y={16 + (idx % 3) * 10}
              width="2"
              height="2"
              fill={p.particle}
              className="animate-drift"
              style={{ animationDelay: `${idx * 0.9}s` }}
            />
          ))}

          {/* === UNDERGROUND BACKEND INFRASTRUCTURE CUTAWAY (y=79..112) === */}
          <rect x="0" y="79" width="360" height="7" fill={p.soil} />
          <rect x="0" y="86" width="360" height="26" fill={p.bedrock} />

          {/* Underground Conduit Pipes */}
          <rect x="28" y="97" width="304" height="3" fill={p.pipe} />
          {/* Vertical Risers connecting underground backend to the village above! */}
          <rect x="36" y="79" width="2" height="18" fill={p.pipe} />
          <rect x="110" y="79" width="2" height="18" fill={p.pipe} />
          <rect x="184" y="79" width="2" height="18" fill={p.pipe} />
          <rect x="256" y="79" width="2" height="18" fill={p.pipe} />
          <rect x="320" y="79" width="2" height="18" fill={p.pipe} />

          {/* Flowing Backend Data Packets */}
          <rect x="44" y="97" width="5" height="3" fill={p.packet} className="animate-packet" />
          <rect
            x="132"
            y="97"
            width="5"
            height="3"
            fill={p.packet}
            className="animate-packet"
            style={{ animationDelay: '0.9s' }}
          />
          <rect
            x="220"
            y="97"
            width="5"
            height="3"
            fill={p.packet}
            className="animate-packet"
            style={{ animationDelay: '1.8s' }}
          />

          {/* 4 Underground Backend Chambers */}
          {[
            { x: 24, label: 'API' },
            { x: 100, label: 'QUEUE' },
            { x: 174, label: 'CACHE' },
            { x: 246, label: 'SQL' },
          ].map((node) => (
            <g key={node.label}>
              <rect x={node.x} y="92" width="24" height="13" fill="#0F172A" />
              <rect x={node.x + 1} y="93" width="22" height="11" fill="#1E293B" />
              <rect x={node.x + 3} y="96" width="3" height="3" fill={p.packet} />
              <rect x={node.x + 8} y="96" width="12" height="2" fill="#94A3B8" />
              <rect x={node.x + 8} y="100" width="8" height="2" fill="#64748B" />
            </g>
          ))}

          {/* Right Bedrock Telemetry Chip */}
          <rect x="304" y="93" width="36" height="11" fill="#0F172A" />
          <rect x="307" y="97" width="3" height="3" fill="#34D399" />
          <rect x="313" y="97" width="24" height="2" fill="#64748B" />
        </svg>
      </div>

      {/* Compact Mobile Underground Caption (bottom dock handles chapter nav on < sm) */}
      <div className="flex items-center justify-between gap-2 bg-surface px-3 py-2 font-mono text-xs text-muted sm:hidden">
        <span className="font-pixel text-accent">UNDERGROUND:</span>
        <span className="truncate">API → RabbitMQ → Redis → SQL</span>
      </div>

      {/* Desktop / Tablet Interactive Landmark Warp Strip */}
      <div className="hidden flex-wrap items-center justify-between gap-2 bg-surface px-4 py-2.5 sm:flex">
        <div className="flex items-center gap-2 font-mono text-xs text-muted">
          <span className="font-pixel uppercase text-accent">BELOW GROUND:</span>
          <span className="hidden md:inline">API → RabbitMQ → Redis → PostgreSQL</span>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-1.5">
          {CHAPTERS.map((chap) => {
            const active = chap.id === activeChapter
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => onSelectChapter(chap.id)}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-pixel border-2 px-2.5 py-1 font-mono text-xs transition-colors duration-150 ${
                  active
                    ? 'border-accent bg-accent-solid font-semibold text-accent-ink'
                    : 'border-rule bg-elevated text-ink hover:border-accent hover:text-accent'
                }`}
              >
                <span>{chap.landmark}</span>
                <span
                  className={`text-xs ${
                    active ? 'opacity-80' : 'text-muted'
                  }`}
                >
                  [{chap.keyHint}]
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
