type PlaceholderImageProps = {
  label: string
  icon?: string
  className?: string
  iconClassName?: string
}

export default function PlaceholderImage({ label, icon, className = '', iconClassName = 'h-16 w-16' }: PlaceholderImageProps) {
  return (
    <div
      className={`group relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-white/[0.06] to-white/[0.01] ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      {icon && (
        <img
          src={`/icons/products/${icon}`}
          alt=""
          className={`relative opacity-30 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 ${iconClassName}`}
        />
      )}
      <span className="absolute left-4 top-4 text-[11px] font-medium uppercase tracking-wider text-white/35">
        Image placeholder
      </span>
      <span className="absolute bottom-4 right-4 text-[11px] font-medium text-white/25">{label}</span>
    </div>
  )
}
