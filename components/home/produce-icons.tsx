import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function LettuceIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" {...props}>
      <path d="M50 90c-22 0-38-16-38-36S30 12 50 12s38 22 38 42-16 36-38 36Z" fill="#86EFAC" />
      <path d="M50 82c-16 0-28-13-28-29S36 20 50 20s28 17 28 33-12 29-28 29Z" fill="#4ADE80" />
      <path d="M50 74c-10 0-18-9-18-21s8-25 18-25 18 13 18 25-8 21-18 21Z" fill="#22C55E" />
      <ellipse cx="41" cy="34" rx="7" ry="4" fill="#BBF7D0" opacity="0.7" />
    </svg>
  );
}

export function BroccoliIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" {...props}>
      <rect x="42" y="62" width="16" height="26" rx="6" fill="#CA8A04" opacity="0.35" />
      <circle cx="50" cy="42" r="30" fill="#16A34A" />
      <circle cx="30" cy="38" r="16" fill="#22C55E" />
      <circle cx="70" cy="38" r="16" fill="#22C55E" />
      <circle cx="50" cy="24" r="17" fill="#4ADE80" />
      <circle cx="40" cy="30" r="5" fill="#86EFAC" opacity="0.8" />
      <circle cx="60" cy="46" r="5" fill="#86EFAC" opacity="0.8" />
    </svg>
  );
}

export function TomatoIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" {...props}>
      <circle cx="50" cy="56" r="34" fill="#DC2626" />
      <ellipse cx="38" cy="44" rx="10" ry="7" fill="#F87171" opacity="0.6" />
      <path d="M50 24c-6-8-16-10-22-6 4 2 6 6 6 6s-8-2-14 4c6 6 16 4 16 4s-10 4-10 12c8 0 14-6 14-6s0 8 8 12c2-8-2-16-2-16s8 4 14-2c-6-6-14-4-14-4s8-4 8-10c-8-2-14 2-14 2s2-4-4 0Z" fill="#16A34A" />
    </svg>
  );
}

export function CarrotIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" {...props}>
      <path d="M56 30c8 4 12 12 10 22L44 88c-4 4-10 0-9-6l14-46c2-6 5-9 7-6Z" fill="#F97316" />
      <path d="M52 34c4 2 6 8 5 14l-14 34c-2 3-6 1-5-3l10-38c1-4 2-7 4-7Z" fill="#FB923C" opacity="0.6" />
      <path d="M50 30c-2-8-8-14-16-16 2 4 2 8 2 8s-6-4-14-2c4 6 12 8 12 8s-8 0-12 6c6 4 14 0 14 0s-6 6-4 12c6-2 10-8 10-8s2 6 8 8c2-6 0-12 0-12s6 2 10-2c-4-4-10-4-10-4Z" fill="#22C55E" />
    </svg>
  );
}

export function CornIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" {...props}>
      <path d="M50 12c12 0 20 10 20 30s-8 46-20 46-20-26-20-46 8-30 20-30Z" fill="#FACC15" />
      {Array.from({ length: 5 }).map((_, row) =>
        Array.from({ length: 3 }).map((_, col) => (
          <circle
            key={`${row}-${col}`}
            cx={40 + col * 10}
            cy={26 + row * 12}
            r="4.2"
            fill="#EAB308"
            opacity={0.7}
          />
        ))
      )}
      <path d="M32 24c-8-6-10-16-6-22 6 4 10 12 10 12s-8-6-14 2c8 4 16 0 16 0s-10 2-10 10c8 2 14-4 14-4Z" fill="#4ADE80" />
      <path d="M68 24c8-6 10-16 6-22-6 4-10 12-10 12s8-6 14 2c-8 4-16 0-16 0s10 2 10 10c-8 2-14-4-14-4Z" fill="#22C55E" />
    </svg>
  );
}

export function OrangeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" {...props}>
      <circle cx="50" cy="54" r="34" fill="#F97316" />
      <ellipse cx="38" cy="42" rx="11" ry="8" fill="#FDBA74" opacity="0.6" />
      <path d="M50 20c2-6 8-10 14-9-2 4-6 7-6 7s6-1 9 4c-5 3-11 1-11 1s5 3 4 8c-5-1-8-5-8-5s-1 5-4 7c-2-5 0-10 0-10s-3 1-6-1c2-3 5-4 8-2Z" fill="#4ADE80" />
    </svg>
  );
}

export function AppleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" {...props}>
      <path
        d="M50 34c8-8 22-8 28 4 6 12 2 34-12 44-6 4-10 4-16 0-6 4-10 4-16 0-14-10-18-32-12-44 6-12 20-12 28-4Z"
        fill="#EF4444"
      />
      <ellipse cx="38" cy="48" rx="9" ry="14" fill="#FCA5A5" opacity="0.55" />
      <rect x="47" y="14" width="6" height="16" rx="3" fill="#78350F" transform="rotate(15 50 22)" />
      <path d="M54 20c6-6 14-6 16-1-5 0-9 3-9 3s6 1 7 6c-6 1-11-2-11-2s3 5 0 9c-4-3-6-8-6-8s-3 2-6 1c1-4 5-7 9-8Z" fill="#22C55E" />
    </svg>
  );
}

export function BananaIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" {...props}>
      <path
        d="M22 42c-2 20 10 40 32 44 18 3 32-6 34-16-8 4-16 2-16 2s16-8 14-24c-6 6-14 8-14 8s10-12 4-26c-4 8-12 14-12 14s2-14-8-22c0 10-4 18-4 18s-8-6-16-4c4 4 8 8 8 8s-10 0-14 8c6 0 12 2 12 2s-14 2-20 -8Z"
        fill="#FACC15"
      />
      <path d="M22 42c4 8 12 12 12 12s-8 2-12-2c-1-4 0-7 0-10Z" fill="#EAB308" opacity="0.5" />
      <rect x="18" y="36" width="8" height="10" rx="3" fill="#78350F" transform="rotate(-20 22 41)" />
    </svg>
  );
}

export function PineappleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" {...props}>
      <path d="M50 90c-16 0-26-14-26-32s10-24 26-24 26 6 26 24-10 32-26 32Z" fill="#EAB308" />
      {Array.from({ length: 4 }).map((_, row) =>
        Array.from({ length: 3 }).map((_, col) => (
          <circle key={`${row}-${col}`} cx={36 + col * 14} cy={44 + row * 11} r="3" fill="#CA8A04" opacity="0.6" />
        ))
      )}
      <path d="M50 34V10M38 34l-8-20M62 34l8-20" stroke="#22C55E" strokeWidth="7" strokeLinecap="round" />
      <path d="M50 34V16M42 34l-6-14M58 34l6-14" stroke="#4ADE80" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function StrawberryIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" {...props}>
      <path d="M50 30c18 0 28 16 24 34-3 16-14 28-24 28s-21-12-24-28c-4-18 6-34 24-34Z" fill="#F43F5E" />
      <ellipse cx="40" cy="46" rx="8" ry="12" fill="#FDA4AF" opacity="0.5" />
      {[[42, 44], [58, 44], [36, 58], [50, 60], [64, 58], [44, 72], [58, 72]].map(([cx, cy], i) => (
        <ellipse key={i} cx={cx} cy={cy} rx="2" ry="3" fill="#FEF08A" />
      ))}
      <path d="M50 30c-6-10-18-12-26-6 6 2 10 6 10 6s-10-2-16 6c8 4 18 2 18 2s-8 4-8 10c8 0 14-4 14-4s2-8-2-14Z" fill="#22C55E" />
      <path d="M50 30c6-10 18-12 26-6-6 2-10 6-10 6s10-2 16 6c-8 4-18 2-18 2s8 4 8 10c-8 0-14-4-14-4s-2-8 2-14Z" fill="#4ADE80" />
    </svg>
  );
}

export function LemonIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" {...props}>
      <ellipse cx="50" cy="52" rx="30" ry="24" fill="#FDE047" />
      <ellipse cx="40" cy="44" rx="9" ry="6" fill="#FEF9C3" opacity="0.7" />
      <path d="M20 52c-4 0-6-2-6-4s2-4 6-4" stroke="#FDE047" strokeWidth="4" strokeLinecap="round" />
      <path d="M80 52c4 0 6-2 6-4s-2-4-6-4" stroke="#FDE047" strokeWidth="4" strokeLinecap="round" />
      <path d="M40 26c2-6 8-8 12-6-3 2-5 5-5 5s5-1 7 3c-4 2-8 0-8 0s3 3 2 6c-4-1-6-4-6-4s-3 1-4-1c1-2 3-3 2-3Z" fill="#4ADE80" />
    </svg>
  );
}

export function AvocadoIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" {...props}>
      <path d="M50 10c16 0 24 20 24 42s-10 38-24 38-24-16-24-38S34 10 50 10Z" fill="#16A34A" />
      <path d="M50 20c12 0 18 17 18 34s-8 30-18 30-18-13-18-30S38 20 50 20Z" fill="#BEF264" />
      <circle cx="50" cy="56" r="13" fill="#78350F" />
      <circle cx="46" cy="52" r="4" fill="#92400E" opacity="0.6" />
    </svg>
  );
}

export function MilkIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" {...props}>
      <path d="M36 16h28l4 14-8 8v52a6 6 0 0 1-6 6H46a6 6 0 0 1-6-6V38l-8-8Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
      <path d="M32 44h36v10H32z" fill="#22C55E" />
      <rect x="42" y="60" width="16" height="6" rx="2" fill="#86EFAC" />
    </svg>
  );
}

export function BreadIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" {...props}>
      <path d="M50 22c20 0 32 12 32 30 0 20-2 32-32 32S18 72 18 52c0-18 12-30 32-30Z" fill="#D97706" />
      <path d="M50 28c16 0 26 10 26 24 0 4-1 7-2 10H26c-1-3-2-6-2-10 0-14 10-24 26-24Z" fill="#F59E0B" />
      <path d="M36 40c3-4 7-6 7-6M50 38c3-4 7-6 7-6M64 40c3-4 7-6 7-6" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
