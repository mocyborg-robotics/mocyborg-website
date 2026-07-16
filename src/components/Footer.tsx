export default function Footer() {
  return (
    <footer className="bg-black">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-10 sm:flex-row sm:justify-between">
        <div className="flex items-center gap-6">
          <img src="/images/mocyborg-text-logo.png" alt="Mocyborg" className="h-3.5 w-auto opacity-70" />
          <div className="flex items-center gap-5">
            <a
              href="https://www.linkedin.com/company/mocyborg"
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
              className="text-white/50 transition-colors duration-300 hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
              </svg>
            </a>
            <a
              href="mailto:calvin.chong@mocyborg.com"
              title="Email"
              className="text-white/50 transition-colors duration-300 hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
            </a>
          </div>
        </div>
        <p className="text-xs text-white/40">&copy; 2026 MOCYBORG. All rights reserved.</p>
      </div>
    </footer>
  )
}
