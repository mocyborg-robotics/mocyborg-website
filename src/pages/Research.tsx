import PageHeading from '../components/PageHeading'
import Reveal from '../components/Reveal'

const capabilities = [
  'Full perception–decision–action integration',
  'Human-like environmental awareness',
  'Continuous learning through physical experience',
  'Autonomous operation across industries and environments',
]

export default function Research() {
  return (
    <section
      className="relative min-h-screen w-full bg-cover bg-center"
      style={{ backgroundImage: "linear-gradient(180deg, rgba(0,0,0,0.55), rgba(0,0,0,0.85)), url('/images/embodied-ai.png')" }}
    >
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col justify-end px-6 pb-24 pt-32 sm:px-12">
        <Reveal>
          <PageHeading>Embodied AI</PageHeading>
        </Reveal>
        <Reveal delay={150}>
          <div className="mt-6 max-w-2xl space-y-4 text-lg text-white/90 sm:text-xl">
            <p>
              Embodied AI is the foundation of physical intelligence–where machines no longer just compute, but
              experience and interact with the world.
            </p>
            <p>
              By combining intelligence with a physical body, these systems can perceive their surroundings, learn
              from real-world interactions, and take meaningful action in dynamic environments.
            </p>
            <p>This marks a shift from automation to true autonomy.</p>
          </div>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-10 max-w-2xl">
            <p className="text-lg font-medium text-white sm:text-xl">Capabilities:</p>
            <ul className="mt-4 space-y-3">
              {capabilities.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-white/90 sm:text-lg">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
