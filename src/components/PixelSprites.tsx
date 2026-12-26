import type { ChapterId, SeasonId, StackGroupId } from '../content'

const AVATAR_TRIM: Record<SeasonId, { cloak: string; cloakDark: string; glow: string }> = {
  spring: { cloak: '#2E7D4A', cloakDark: '#1E5230', glow: '#F472B6' },
  summer: { cloak: '#1D6FA5', cloakDark: '#13496E', glow: '#FBBF24' },
  autumn: { cloak: '#B44B20', cloakDark: '#782F12', glow: '#F59E0B' },
  winter: { cloak: '#3B82F6', cloakDark: '#1E3A8A', glow: '#34D399' },
}

export function PixelAvatar({
  season,
  className = 'h-16 w-16',
}: {
  season: SeasonId
  className?: string
}) {
  const pal = AVATAR_TRIM[season]
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className={`pixel-crisp shrink-0 ${className}`}
    >
      {/* Background badge */}
      <rect x="0" y="0" width="24" height="24" fill="rgb(var(--elevated))" />
      {/* Subtle sky/horizon tint */}
      <rect x="1" y="1" width="22" height="14" fill="rgb(var(--canvas))" />
      {/* Hair / Cap */}
      <rect x="7" y="3" width="10" height="2" fill="#2A211B" />
      <rect x="6" y="5" width="12" height="3" fill="#2A211B" />
      <rect x="6" y="8" width="2" height="2" fill="#2A211B" />
      <rect x="16" y="8" width="2" height="2" fill="#2A211B" />
      {/* Retro headset / adventurer band */}
      <rect x="6" y="6" width="12" height="1" fill={pal.glow} />
      {/* Face */}
      <rect x="8" y="8" width="8" height="6" fill="#F2C9A0" />
      <rect x="7" y="9" width="1" height="4" fill="#E3B387" />
      <rect x="16" y="9" width="1" height="4" fill="#E3B387" />
      {/* Eyes */}
      <rect x="9" y="10" width="2" height="2" fill="#1F1915" />
      <rect x="13" y="10" width="2" height="2" fill="#1F1915" />
      <rect x="9" y="10" width="1" height="1" fill="#FFFFFF" />
      <rect x="13" y="10" width="1" height="1" fill="#FFFFFF" />
      {/* Warm smile */}
      <rect x="11" y="13" width="2" height="1" fill="#9E6245" />
      {/* Scarf / Collar */}
      <rect x="6" y="14" width="12" height="2" fill={pal.glow} />
      <rect x="7" y="15" width="10" height="1" fill={pal.cloakDark} />
      {/* Cloak / Tunic */}
      <rect x="5" y="16" width="14" height="6" fill={pal.cloak} />
      <rect x="5" y="16" width="2" height="6" fill={pal.cloakDark} />
      <rect x="17" y="16" width="2" height="6" fill={pal.cloakDark} />
      {/* Belt & Buckle */}
      <rect x="6" y="20" width="12" height="2" fill="#3B2B20" />
      <rect x="11" y="20" width="2" height="2" fill="#FBBF24" />
      {/* Glowing Backend Lantern Staff on right */}
      <rect x="20" y="9" width="1" height="13" fill="#6E4E37" />
      <rect x="19" y="7" width="3" height="3" fill={pal.glow} />
      <rect x="20" y="8" width="1" height="1" fill="#FFFFFF" />
    </svg>
  )
}

export function SeasonPixelIcon({
  season,
  className = 'h-4 w-4',
}: {
  season: SeasonId
  className?: string
}) {
  if (season === 'spring') {
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" shapeRendering="crispEdges" className={`pixel-crisp shrink-0 ${className}`}>
        <rect x="6" y="2" width="4" height="4" fill="#E8799A" />
        <rect x="2" y="6" width="4" height="4" fill="#F4A3BA" />
        <rect x="10" y="6" width="4" height="4" fill="#F4A3BA" />
        <rect x="4" y="10" width="3" height="4" fill="#E8799A" />
        <rect x="9" y="10" width="3" height="4" fill="#E8799A" />
        <rect x="6" y="6" width="4" height="4" fill="#FBBF24" />
        <rect x="7" y="7" width="2" height="2" fill="#FEF08A" />
      </svg>
    )
  }

  if (season === 'summer') {
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" shapeRendering="crispEdges" className={`pixel-crisp shrink-0 ${className}`}>
        <rect x="7" y="1" width="2" height="2" fill="#F59E0B" />
        <rect x="7" y="13" width="2" height="2" fill="#F59E0B" />
        <rect x="1" y="7" width="2" height="2" fill="#F59E0B" />
        <rect x="13" y="7" width="2" height="2" fill="#F59E0B" />
        <rect x="3" y="3" width="2" height="2" fill="#FBBF24" />
        <rect x="11" y="3" width="2" height="2" fill="#FBBF24" />
        <rect x="3" y="11" width="2" height="2" fill="#FBBF24" />
        <rect x="11" y="11" width="2" height="2" fill="#FBBF24" />
        <rect x="5" y="5" width="6" height="6" fill="#F59E0B" />
        <rect x="6" y="6" width="4" height="4" fill="#FDE047" />
      </svg>
    )
  }

  if (season === 'autumn') {
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" shapeRendering="crispEdges" className={`pixel-crisp shrink-0 ${className}`}>
        <rect x="7" y="2" width="2" height="3" fill="#C2410C" />
        <rect x="5" y="4" width="6" height="3" fill="#EA580C" />
        <rect x="3" y="6" width="10" height="3" fill="#C2410C" />
        <rect x="5" y="9" width="6" height="2" fill="#D97706" />
        <rect x="7" y="6" width="2" height="5" fill="#F59E0B" />
        <rect x="7" y="11" width="2" height="3" fill="#78350F" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" shapeRendering="crispEdges" className={`pixel-crisp shrink-0 ${className}`}>
      <rect x="7" y="1" width="2" height="14" fill="#93C5FD" />
      <rect x="1" y="7" width="14" height="2" fill="#93C5FD" />
      <rect x="3" y="3" width="2" height="2" fill="#60A5FA" />
      <rect x="11" y="3" width="2" height="2" fill="#60A5FA" />
      <rect x="3" y="11" width="2" height="2" fill="#60A5FA" />
      <rect x="11" y="11" width="2" height="2" fill="#60A5FA" />
      <rect x="6" y="6" width="4" height="4" fill="#EFF6FF" />
    </svg>
  )
}

export function ChapterPixelIcon({
  chapter,
  className = 'h-4 w-4',
}: {
  chapter: ChapterId
  className?: string
}) {
  if (chapter === 'status') {
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" shapeRendering="crispEdges" className={`pixel-crisp shrink-0 ${className}`}>
        {/* Cozy Farmhouse / Almanac Emblem */}
        <rect x="7" y="2" width="2" height="2" fill="#B45309" />
        <rect x="5" y="4" width="6" height="2" fill="#C2410C" />
        <rect x="3" y="6" width="10" height="2" fill="#9A3412" />
        <rect x="4" y="8" width="8" height="6" fill="#E7DEC9" />
        <rect x="7" y="10" width="2" height="4" fill="#78350F" />
        <rect x="5" y="9" width="2" height="2" fill="#FBBF24" />
        <rect x="9" y="9" width="2" height="2" fill="#FBBF24" />
      </svg>
    )
  }

  if (chapter === 'quests') {
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" shapeRendering="crispEdges" className={`pixel-crisp shrink-0 ${className}`}>
        {/* Quest Scroll */}
        <rect x="3" y="2" width="10" height="2" fill="#B45309" />
        <rect x="4" y="4" width="8" height="8" fill="#F5E6C8" />
        <rect x="5" y="5" width="6" height="1" fill="#785A3A" />
        <rect x="5" y="7" width="5" height="1" fill="#785A3A" />
        <rect x="5" y="9" width="4" height="1" fill="#785A3A" />
        <rect x="9" y="9" width="2" height="2" fill="#DC2626" />
        <rect x="3" y="12" width="10" height="2" fill="#B45309" />
      </svg>
    )
  }

  if (chapter === 'jobs') {
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" shapeRendering="crispEdges" className={`pixel-crisp shrink-0 ${className}`}>
        {/* RO Guild Crest / Shield */}
        <rect x="3" y="2" width="10" height="7" fill="#3B82F6" />
        <rect x="4" y="3" width="8" height="5" fill="#1D4ED8" />
        <rect x="4" y="9" width="8" height="2" fill="#3B82F6" />
        <rect x="5" y="11" width="6" height="2" fill="#2563EB" />
        <rect x="7" y="13" width="2" height="1" fill="#2563EB" />
        <rect x="7" y="4" width="2" height="6" fill="#FBBF24" />
        <rect x="5" y="6" width="6" height="2" fill="#FBBF24" />
      </svg>
    )
  }

  if (chapter === 'rucksack') {
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" shapeRendering="crispEdges" className={`pixel-crisp shrink-0 ${className}`}>
        {/* Harvest Moon Leather Rucksack */}
        <rect x="6" y="2" width="4" height="2" fill="#78350F" />
        <rect x="3" y="4" width="10" height="10" fill="#B45309" />
        <rect x="4" y="5" width="8" height="4" fill="#D97706" />
        <rect x="3" y="8" width="10" height="1" fill="#78350F" />
        <rect x="7" y="7" width="2" height="3" fill="#FDE047" />
        <rect x="4" y="10" width="3" height="3" fill="#92400E" />
        <rect x="9" y="10" width="3" height="3" fill="#92400E" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" shapeRendering="crispEdges" className={`pixel-crisp shrink-0 ${className}`}>
      {/* Harvest Moon Shipping Bin & Envelope */}
      <rect x="2" y="6" width="12" height="8" fill="#92400E" />
      <rect x="3" y="7" width="10" height="6" fill="#B45309" />
      <rect x="2" y="9" width="12" height="1" fill="#78350F" />
      <rect x="5" y="3" width="6" height="4" fill="#F8FAFC" />
      <rect x="6" y="4" width="1" height="1" fill="#EF4444" />
      <rect x="9" y="4" width="1" height="1" fill="#EF4444" />
      <rect x="7" y="5" width="2" height="1" fill="#EF4444" />
    </svg>
  )
}

export function StackPixelSprite({
  group,
  className = 'h-8 w-8',
}: {
  group: StackGroupId
  className?: string
}) {
  if (group === 'languages') {
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" shapeRendering="crispEdges" className={`pixel-crisp shrink-0 ${className}`}>
        <rect x="3" y="2" width="10" height="12" fill="#2563EB" />
        <rect x="4" y="3" width="8" height="10" fill="#1E3A8A" />
        <rect x="5" y="5" width="2" height="2" fill="#93C5FD" />
        <rect x="9" y="5" width="2" height="2" fill="#93C5FD" />
        <rect x="6" y="8" width="4" height="2" fill="#FDE047" />
        <rect x="5" y="11" width="6" height="1" fill="#60A5FA" />
      </svg>
    )
  }

  if (group === 'runtimes') {
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" shapeRendering="crispEdges" className={`pixel-crisp shrink-0 ${className}`}>
        {/* Blacksmith Anvil */}
        <rect x="2" y="5" width="12" height="3" fill="#475569" />
        <rect x="3" y="5" width="10" height="1" fill="#94A3B8" />
        <rect x="5" y="8" width="6" height="3" fill="#334155" />
        <rect x="3" y="11" width="10" height="2" fill="#1E293B" />
        <rect x="7" y="2" width="2" height="2" fill="#FBBF24" />
        <rect x="10" y="3" width="1" height="1" fill="#F97316" />
      </svg>
    )
  }

  if (group === 'data') {
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" shapeRendering="crispEdges" className={`pixel-crisp shrink-0 ${className}`}>
        {/* Data Crystal Vault */}
        <rect x="7" y="1" width="2" height="2" fill="#60A5FA" />
        <rect x="5" y="3" width="6" height="3" fill="#3B82F6" />
        <rect x="4" y="6" width="8" height="5" fill="#2563EB" />
        <rect x="6" y="4" width="2" height="5" fill="#BFDBFE" />
        <rect x="5" y="11" width="6" height="2" fill="#1D4ED8" />
        <rect x="7" y="13" width="2" height="2" fill="#1E40AF" />
      </svg>
    )
  }

  if (group === 'orm') {
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" shapeRendering="crispEdges" className={`pixel-crisp shrink-0 ${className}`}>
        {/* Emerald Schema Tablet */}
        <rect x="3" y="2" width="10" height="12" fill="#15803D" />
        <rect x="4" y="3" width="8" height="10" fill="#166534" />
        <rect x="5" y="4" width="6" height="2" fill="#86EFAC" />
        <rect x="5" y="7" width="2" height="2" fill="#4ADE80" />
        <rect x="8" y="7" width="3" height="2" fill="#4ADE80" />
        <rect x="5" y="10" width="6" height="2" fill="#86EFAC" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" shapeRendering="crispEdges" className={`pixel-crisp shrink-0 ${className}`}>
      {/* Ops Lantern */}
      <rect x="6" y="1" width="4" height="2" fill="#475569" />
      <rect x="4" y="3" width="8" height="2" fill="#334155" />
      <rect x="5" y="5" width="6" height="6" fill="#F59E0B" />
      <rect x="6" y="6" width="4" height="4" fill="#FEF08A" />
      <rect x="4" y="11" width="8" height="2" fill="#334155" />
      <rect x="5" y="13" width="6" height="2" fill="#1E293B" />
    </svg>
  )
}
