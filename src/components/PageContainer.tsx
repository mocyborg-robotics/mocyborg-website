import type { ReactNode } from 'react'

export default function PageContainer({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-6xl px-6 pb-24 pt-32 sm:px-12 ${className}`}>{children}</div>
}
