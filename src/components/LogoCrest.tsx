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

export default function LogoCrest({
  size = 'md',
  className = '',
  alt = 'Velour Hair & Beauty Logo',
}: LogoCrestProps) {
  const wrapper = `rounded-full overflow-hidden bg-charcoal ring-2 ring-gold/40 shadow-sm shrink-0 ${SIZE_CLASSES[size]} ${className}`

  return (
    <div className={wrapper}>
      <svg viewBox="0 0 100 100" className="w-full h-full block" role="img" aria-label={alt}>
        <circle cx="50" cy="50" r="48" fill="#1F1C1A" />
        <circle cx="50" cy="50" r="43" fill="none" stroke="#B8863B" strokeWidth="1.5" strokeOpacity="0.55" />
        <path
          d="M31 32L50 70L69 32"
          fill="none"
          stroke="#FAF7F2"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M40 32L50 52L60 32"
          fill="none"
          stroke="#B8863B"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}
