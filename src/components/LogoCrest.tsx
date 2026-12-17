import { useState } from 'react'

interface LogoCrestProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  alt?: string
}

const SIZE_CLASSES: Record<string, string> = {
  sm: 'w-8 h-8',
  md: 'w-11 h-11',
  lg: 'w-16 h-16 sm:w-20 sm:h-20',
  xl: 'w-20 h-20',
}

export default function LogoCrest({ size = 'md', className = '', alt = 'Hair Junction & Beauty Est. 2009 Logo' }: LogoCrestProps) {
  const [error, setError] = useState(false)
  const wrapper = `rounded-full overflow-hidden bg-charcoal ring-2 ring-charcoal/15 shadow-sm shrink-0 ${SIZE_CLASSES[size]} ${className}`

  if (error) {
    return (
      <div className={wrapper}>
        <svg viewBox="0 0 200 200" className="w-full h-full block" role="img" aria-label={alt}>
          <defs>
            <path id="hjTopArc" d="M 32,100 A 68,68 0 1,1 168,100" />
            <path id="hjBottomArc" d="M 24,106 A 76,76 0 0,0 176,106" />
          </defs>
          <circle cx="100" cy="100" r="98" fill="#111111" />
          <circle cx="100" cy="100" r="93" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-opacity="0.22" />
          <text fill="#FFFFFF" font-family="'Plus Jakarta Sans', Arial, sans-serif" font-weight="800" font-size="25" letter-spacing="4">
            <textPath href="#hjTopArc" startOffset="50%" text-anchor="middle">HAIR</textPath>
          </text>
          <line x1="12" y1="88" x2="46" y2="88" stroke="#FFFFFF" stroke-width="2" />
          <text x="29" y="104" fill="#FFFFFF" font-family="'Plus Jakarta Sans', Arial, sans-serif" font-weight="800" font-size="13" letter-spacing="1" text-anchor="middle">EST.</text>
          <line x1="12" y1="111" x2="46" y2="111" stroke="#FFFFFF" stroke-width="2" />
          <line x1="154" y1="88" x2="188" y2="88" stroke="#FFFFFF" stroke-width="2" />
          <text x="171" y="104" fill="#FFFFFF" font-family="'Plus Jakarta Sans', Arial, sans-serif" font-weight="800" font-size="13" letter-spacing="0.5" text-anchor="middle">2009</text>
          <line x1="154" y1="111" x2="188" y2="111" stroke="#FFFFFF" stroke-width="2" />
          <g fill="#FFFFFF">
            <path d="M92,52 C108,49 124,59 127,76 C130,90 123,102 128,116 C131,126 125,137 114,142 C119,133 119,122 114,113 C109,103 113,92 108,82 C104,74 95,70 86,73 C81,75 77,80 73,77 C68,73 69,62 76,56 C81,52 87,52 92,52 Z" />
            <path d="M106,64 C118,67 124,80 120,93 C117,102 121,112 118,122 C116,129 110,134 103,136 C108,129 109,120 106,112 C103,103 106,93 102,84 C99,77 93,73 87,72 C93,66 100,63 106,64 Z" opacity="0.9" />
            <path d="M74,64 C68,70 68,81 75,85 C80,88 86,84 90,79 C84,79 78,74 79,67 C79,65 80,63 81,62 C78,62 76,63 74,64 Z" />
            <g transform="translate(88, 102) rotate(-24)">
              <path d="M-2,-46 L2,-46 L3,6 L-3,6 Z" />
              <path d="M-1,-44 L4,-44 L1,6 L-4,6 Z" transform="rotate(24 0 0)" />
              <circle cx="0" cy="0" r="2.2" fill="#111111" />
              <rect x="-5.5" y="5" width="3.5" height="17" rx="1.5" transform="rotate(14 -4 5)" />
              <rect x="2" y="5" width="3.5" height="17" rx="1.5" transform="rotate(-14 4 5)" />
              <circle cx="-8.5" cy="27" r="7.5" fill="none" stroke="#FFFFFF" stroke-width="3.2" />
              <circle cx="8.5" cy="27" r="7.5" fill="none" stroke="#FFFFFF" stroke-width="3.2" />
            </g>
          </g>
          <text fill="#FFFFFF" font-family="'Plus Jakarta Sans', Arial, sans-serif" font-weight="800" font-size="22" letter-spacing="2.5">
            <textPath href="#hjBottomArc" startOffset="50%" text-anchor="middle">JUNCTION</textPath>
          </text>
        </svg>
      </div>
    )
  }

  return (
    <img
      src="/logo-crest.png"
      alt={alt}
      className={`object-cover block ${wrapper}`}
      onError={() => setError(true)}
      decoding="async"
      loading="eager"
    />
  )
}
