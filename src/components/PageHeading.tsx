import type { ReactNode } from 'react'

export default function PageHeading({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`text-4xl font-semibold tracking-tight text-white sm:text-5xl ${className}`}>
      {children}
      <span className="text-brand-red">.</span>
    </h2>
  )
}
