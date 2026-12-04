/** Un trencito que cruza el fondo cada tanto. Puro capricho. */
export function GhostTrain() {
  return (
    <div className="ghost-train" aria-hidden="true">
      <svg width="190" height="34" viewBox="0 0 190 34" fill="none">
        <rect x="2" y="4" width="118" height="22" rx="7" fill="var(--color-platform)" stroke="var(--color-rail)" strokeWidth="2" />
        <rect x="124" y="4" width="62" height="22" rx="7" fill="var(--color-platform)" stroke="var(--color-rail)" strokeWidth="2" />
        <rect x="2" y="4" width="118" height="4" rx="2" fill="var(--color-safety)" opacity="0.8" />
        <rect x="124" y="4" width="62" height="4" rx="2" fill="var(--color-safety)" opacity="0.8" />
        {[14, 34, 54, 74, 94, 136, 156].map((x) => (
          <rect key={x} x={x} y="12" width="12" height="9" rx="2" fill="var(--color-line-a)" opacity="0.5" />
        ))}
        <circle cx="16" cy="29" r="4" fill="var(--color-rail)" />
        <circle cx="104" cy="29" r="4" fill="var(--color-rail)" />
        <circle cx="136" cy="29" r="4" fill="var(--color-rail)" />
        <circle cx="176" cy="29" r="4" fill="var(--color-rail)" />
      </svg>
    </div>
  )
}
