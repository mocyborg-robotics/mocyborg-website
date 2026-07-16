import PageHeading from '../components/PageHeading'
import PlaceholderImage from '../components/PlaceholderImage'
import Reveal from '../components/Reveal'

const spotlights = [
  {
    icon: '6-in-1.svg',
    eyebrow: 'Cleaning, unified',
    title: 'All-in-1',
    body: 'Sweep, scrub, vacuum, dust-mop, disinfect and self-clean — one machine replaces six.',
  },
  {
    icon: 'obstacle-avoidance.svg',
    eyebrow: 'Aware of everything',
    title: 'Obstacle Avoidance',
    body: 'More than 15 high-precision sensors work together to ensure a safe work environment, in real time.',
  },
  {
    icon: 'ultra-quiet.svg',
    eyebrow: 'Barely there',
    title: 'Ultra Quiet',
    body: 'As low as 55dB@1m, even at full cleaning capacity — quiet enough to run alongside people, any time of day.',
  },
  {
    icon: 'AloT.svg',
    eyebrow: 'Moves through your building',
    title: 'AIoT',
    body: 'Automatic elevator and gate access means MO-GX100 moves between floors and zones entirely on its own.',
  },
]

const specs = [
  {
    icon: 'flexible.svg',
    title: 'Flexible',
    lines: ['Gradability: 8°', 'Min. Passable Width: 700mm'],
  },
  {
    icon: 'efficient.svg',
    title: 'Efficient',
    lines: ['Roller Brush Width: 520mm', 'Mop Pad Width: 540mm / 580mm (optional)', 'Cleaning Efficiency: 1197–1368m²/h'],
  },
  {
    icon: '1-click-deployment.svg',
    title: '1-Click Deployment',
    lines: ['Built-in application enables easy deployment and quick activation of cleaning tasks.'],
  },
  {
    icon: 'easy-maintenance.svg',
    title: 'Easy Maintenance',
    lines: ['Integrated piping design reduces blockages.', 'Modular cleaning tools.'],
  },
  {
    icon: 'digital-management.svg',
    title: 'Digital Management',
    lines: ['OTA updates', 'Cleaning reports available'],
  },
]

const tags = ['Fully automatic', 'No water added', 'No need to replace cleaning components']

export default function MoGx100() {
  return (
    <div className="bg-black">
      <section className="relative overflow-hidden pt-32">
        <div
          className="pointer-events-none absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 opacity-20 blur-[120px]"
          style={{ background: 'radial-gradient(circle, #EB3223, transparent 70%)' }}
        />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 pb-20 sm:px-12 lg:flex-row lg:justify-between">
          <Reveal className="max-w-xl text-center lg:text-left">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/50">
              All-in-One InstantClean Robot
            </h3>
            <h1 className="accent-underline mt-4 text-6xl font-bold tracking-tight sm:text-7xl">MO-GX100</h1>
            <p className="mt-8 text-lg text-white/80 sm:text-xl">
              A fully autonomous commercial cleaning robot powered by AI, digital twin simulation, and 6-in-1
              functionality.
            </p>
            <p className="mt-3 text-lg text-white/60 sm:text-xl">
              Engineer the future with intelligence, advanced with determination.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <img src="/images/mo-gx100.png" alt="MO-GX100" className="w-full max-w-md drop-shadow-2xl lg:max-w-lg" />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pt-8 sm:px-12">
        <div className="flex flex-col gap-28 sm:gap-36">
          {spotlights.map((feature, index) => {
            const reversed = index % 2 === 1
            return (
              <Reveal
                key={feature.title}
                className={`flex flex-col items-center gap-10 lg:flex-row lg:gap-16 ${
                  reversed ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <PlaceholderImage
                  icon={feature.icon}
                  label={`${feature.title} — replace me`}
                  className="aspect-[4/3] w-full lg:w-1/2"
                  iconClassName="h-24 w-24"
                />
                <div className="w-full text-center lg:w-1/2 lg:text-left">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-red">{feature.eyebrow}</p>
                  <h3 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                    {feature.title}
                  </h3>
                  <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-white/70 lg:mx-0">
                    {feature.body}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-28 sm:px-12">
        <Reveal className="text-center">
          <PageHeading>Tech Specs</PageHeading>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {specs.map((spec, index) => (
            <Reveal key={spec.title} delay={index * 70}>
              <PlaceholderImage icon={spec.icon} label={spec.title} className="aspect-[16/10] w-full" iconClassName="h-12 w-12" />
              <div className="mt-5">
                <h4 className="text-base font-semibold uppercase tracking-wide text-white">{spec.title}</h4>
                {spec.lines.map((line) => (
                  <p key={line} className="mt-1.5 text-sm leading-snug text-white/55">
                    {line}
                  </p>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden px-6 py-32 text-center sm:px-12">
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 opacity-20 blur-[120px]"
          style={{ background: 'radial-gradient(ellipse, #EB3223, transparent 70%)' }}
        />
        <Reveal className="relative mx-auto max-w-3xl">
          <h3 className="text-2xl font-semibold text-white sm:text-4xl">
            4,000 square meters of general area,
            <br className="hidden sm:block" /> four cleaning procedures at one time.
          </h3>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-3 text-sm font-medium text-white/60 sm:text-base">
            {tags.map((tag, index) => (
              <span key={tag} className="flex items-center gap-x-3">
                {index > 0 && (
                  <span className="text-white/20" aria-hidden="true">
                    ·
                  </span>
                )}
                <span>{tag}</span>
              </span>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  )
}
