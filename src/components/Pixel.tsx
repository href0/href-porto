import { iconPixels, type IconKey } from '../presentation'

export function PixelIcon({ name, className = 'ic' }: { name: IconKey; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 10 10" shapeRendering="crispEdges" aria-hidden="true">
      {iconPixels(name).map((p) => <rect key={`${p.x}-${p.y}`} x={p.x} y={p.y} width="1" height="1" fill={p.fill} />)}
    </svg>
  )
}
