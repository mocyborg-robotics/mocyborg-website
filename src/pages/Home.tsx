import Reveal from '../components/Reveal'

export default function Home() {
  return (
    <>
      <section className="relative h-screen w-full overflow-hidden">
        <video autoPlay muted loop playsInline className="absolute inset-0 h-full w-full object-cover">
          <source src="/videos/mocyborg-home.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40" />
        <div className="absolute inset-0 flex flex-col justify-end px-6 pb-24 sm:px-12 sm:pb-32">
          <div className="mx-auto w-full max-w-6xl">
            <Reveal>
              <h1 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-6xl">
                MOCYBORG is shaping a future where intelligent machines seamlessly integrate into the real world.
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <a
                href="mailto:calvin.chong@mocyborg.com"
                className="mt-8 inline-flex items-center gap-2 text-xl font-medium text-white/90 underline decoration-white/40 underline-offset-4 transition-colors duration-300 hover:text-white hover:decoration-white sm:text-2xl"
              >
                Contact Us <span aria-hidden>→</span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative h-screen w-full overflow-hidden">
        <video autoPlay muted loop playsInline className="absolute inset-0 h-full w-full object-cover">
          <source src="/videos/mocyborg-vision.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/30" />
        <div className="absolute inset-0 flex flex-col justify-end px-6 pb-24 sm:px-12 sm:pb-32">
          <div className="mx-auto w-full max-w-6xl">
            <Reveal>
              <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                Our Vision<span className="text-brand-red">.</span>
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-4 max-w-2xl text-lg font-normal leading-snug text-white/90 sm:text-2xl">
                We envision a world where robots and humans move as one–seamlessly, naturally, and without limits.
                Where intelligent machines elevate everyday life and unlock the full spectrum of human potential.
                More than tools, they become trusted partners–powering industries, empowering individuals, and
                opening doors to possibilities yet to be imagined.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
