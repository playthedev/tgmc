type ProductGlyphProps = {
  slug: string;
  className?: string;
};

const common = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Glyph({ slug }: { slug: string }) {
  switch (slug) {
    case "water-softeners":
      return (
        <g {...common}>
          <rect x="20" y="10" width="24" height="40" rx="3" />
          <line x1="20" y1="22" x2="44" y2="22" />
          <line x1="26" y1="30" x2="38" y2="30" />
          <line x1="26" y1="35" x2="38" y2="35" />
          <line x1="26" y1="40" x2="38" y2="40" />
          <path d="M32 4 v6 M28 8 l4 -4 l4 4" />
          <path d="M32 60 v-6 M28 56 l4 4 l4 -4" />
        </g>
      );
    case "sand-filters":
      return (
        <g {...common}>
          <rect x="18" y="8" width="28" height="44" rx="3" />
          <line x1="18" y1="18" x2="46" y2="18" strokeDasharray="2 3" />
          <line x1="18" y1="27" x2="46" y2="27" strokeDasharray="2 3" />
          <line x1="18" y1="36" x2="46" y2="36" strokeDasharray="2 3" />
          <line x1="18" y1="45" x2="46" y2="45" strokeDasharray="2 3" />
          <line x1="32" y1="2" x2="32" y2="8" />
          <line x1="32" y1="52" x2="32" y2="58" />
        </g>
      );
    case "drinking-ro-systems":
      return (
        <g {...common}>
          <circle cx="32" cy="26" r="16" />
          <circle cx="32" cy="26" r="9" strokeDasharray="1.5 3" />
          <path d="M32 44 v8" />
          <path d="M24 54 h16" />
          <path d="M32 54 v4" />
        </g>
      );
    case "heat-pumps":
      return (
        <g {...common}>
          <rect x="12" y="14" width="26" height="36" rx="3" />
          <circle cx="46" cy="22" r="10" />
          <path d="M46 15 v14 M39 22 h14" />
          <path d="M42.5 18.5 l7 7 M49.5 18.5 l-7 7" />
          <line x1="17" y1="24" x2="33" y2="24" />
          <line x1="17" y1="32" x2="33" y2="32" />
          <line x1="17" y1="40" x2="33" y2="40" />
        </g>
      );
    case "pressure-pumps":
      return (
        <g {...common}>
          <circle cx="32" cy="30" r="20" />
          <path d="M32 30 l9 -9" />
          <circle cx="32" cy="30" r="2" fill="currentColor" />
          <path d="M20 42 l4 -4 M44 42 l-4 -4" />
          <path d="M14 30 h4 M46 30 h4 M32 10 v4" />
        </g>
      );
    case "recirculation-pumps":
      return (
        <g {...common}>
          <path d="M20 22 a14 14 0 1 1 -3 8" />
          <path d="M14 26 l3 4 l5 -2" />
          <path d="M44 38 a14 14 0 1 1 3 -8" />
          <path d="M50 34 l-3 -4 l-5 2" />
        </g>
      );
    case "solar-water-heating":
      return (
        <g {...common}>
          <rect x="10" y="34" width="30" height="14" rx="2" transform="skewX(-8)" />
          <circle cx="47" cy="18" r="7" />
          <path d="M47 6 v4 M47 26 v4 M35 18 h4 M56 18 h4 M39 10 l3 3 M52 23 l3 3 M39 26 l3 -3 M52 13 l3 -3" />
        </g>
      );
    case "solar-heat-pump-hybrid":
      return (
        <g {...common}>
          <rect x="8" y="36" width="24" height="12" rx="2" transform="skewX(-8)" />
          <circle cx="40" cy="20" r="6" />
          <path d="M40 10 v3 M40 27 v3 M31 20 h3 M46 20 h3" />
          <circle cx="48" cy="42" r="9" />
          <path d="M48 34 v16 M40 42 h16" />
        </g>
      );
    case "water-level-controllers":
      return (
        <g {...common}>
          <rect x="16" y="8" width="24" height="34" rx="2" />
          <line x1="16" y1="24" x2="40" y2="24" strokeDasharray="2 3" />
          <line x1="16" y1="32" x2="40" y2="32" />
          <circle cx="46" cy="18" r="4" />
          <path d="M46 22 v20 M42 42 h8" />
        </g>
      );
    case "sump-motors":
      return (
        <g {...common}>
          <rect x="14" y="20" width="24" height="20" rx="2" />
          <circle cx="26" cy="30" r="6" />
          <line x1="38" y1="30" x2="50" y2="30" />
          <rect x="50" y="26" width="6" height="8" rx="1" />
          <line x1="18" y1="14" x2="18" y2="20" />
          <line x1="34" y1="14" x2="34" y2="20" />
        </g>
      );
    case "water-coolers":
      return (
        <g {...common}>
          <rect x="18" y="10" width="28" height="40" rx="3" />
          <path d="M32 16 v12 M26 22 h12" />
          <line x1="18" y1="34" x2="46" y2="34" />
          <path d="M25 40 v6 M32 40 v6 M39 40 v6" />
          <rect x="27" y="48" width="10" height="4" rx="1" />
        </g>
      );
    case "water-purification-plants":
      return (
        <g {...common}>
          <rect x="8" y="20" width="14" height="30" rx="2" />
          <rect x="26" y="14" width="14" height="36" rx="2" />
          <rect x="44" y="24" width="12" height="26" rx="2" />
          <path d="M22 30 h4 M40 30 h4" />
          <line x1="8" y1="50" x2="56" y2="50" />
          <path d="M15 14 v6 M33 8 v6 M50 18 v6" />
        </g>
      );
    case "safety-nets":
      return (
        <g {...common}>
          <path d="M12 14 h40 v36 h-40 z" />
          <path d="M12 26 h40 M12 38 h40" />
          <path d="M24 14 v36 M36 14 v36" />
          <path d="M12 14 l12 12 M36 38 l12 12" strokeDasharray="2 3" />
        </g>
      );
    default:
      return <circle cx="32" cy="32" r="18" {...common} />;
  }
}

export default function ProductGlyph({ slug, className = "" }: ProductGlyphProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <Glyph slug={slug} />
    </svg>
  );
}
