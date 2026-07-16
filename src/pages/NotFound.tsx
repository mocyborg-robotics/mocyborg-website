import { Link } from 'react-router-dom'
import PageContainer from '../components/PageContainer'

export default function NotFound() {
  return (
    <PageContainer className="flex min-h-[70vh] flex-col items-center justify-center text-center">
      <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
        404<span className="text-brand-red">.</span>
      </h2>
      <p className="mt-4 text-white/60">This page doesn't exist.</p>
      <Link
        to="/"
        className="mt-8 text-lg font-medium text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
      >
        Back to Home →
      </Link>
    </PageContainer>
  )
}
