/**
 * Fleur stylisee reprise du logo (8 petales + coeur), utilisee en motif
 * decoratif a faible densite (DESIGN.md §2). Purement decorative.
 */
export function Flower({
  size = 40,
  petalColor = "var(--terracotta)",
  centerColor = "var(--mustard)",
  className = "",
}: {
  size?: number;
  petalColor?: string;
  centerColor?: string;
  className?: string;
}) {
  const petals = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {petals.map((angle) => (
        <ellipse
          key={angle}
          cx="50"
          cy="25"
          rx="8.5"
          ry="20"
          fill={petalColor}
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="11" fill={centerColor} />
    </svg>
  );
}

/**
 * Separateur de section : une fleur centree flanquee de deux filets sable.
 */
export function FloralDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-4 ${className}`}
    >
      <span className="h-px w-12 bg-sand sm:w-20" />
      <Flower size={34} petalColor="var(--salmon)" centerColor="var(--mustard)" />
      <span className="h-px w-12 bg-sand sm:w-20" />
    </div>
  );
}
