import PageContainer from '../components/PageContainer'
import PageHeading from '../components/PageHeading'
import Reveal from '../components/Reveal'

const culture = [
  {
    title: 'Dream Bold. Build Real.',
    body: 'We believe in thinking beyond limits and turning imagination into reality. Big ideas drive us—but execution defines us.',
  },
  {
    title: 'Ambition with Precision',
    body: 'We set bold, transformative goals and pursue them with discipline and focus. Every vision is backed by thoughtful planning and measurable outcomes.',
  },
  {
    title: 'Think Deep. Execute Smart.',
    body: 'We value critical thinking and attention to detail. We work efficiently, ask the right questions, and continuously refine our approach to achieve better results.',
  },
  {
    title: 'Curiosity Drives Opportunity',
    body: 'We take initiative and stay alert to opportunities. By observing deeply and thinking ahead, we identify possibilities others might miss—and act on them decisively.',
  },
  {
    title: 'Professional. Grounded. Relentless.',
    body: 'We hold ourselves to high standards while staying humble and practical. We move fast, stay focused, and deliver with consistency and integrity.',
  },
  {
    title: 'Challenge Ideas, Not People',
    body: 'We encourage open discussion, diverse thinking, and constructive debate. Strong ideas win—not egos. Team success always comes first.',
  },
  {
    title: 'Speed is Our Advantage',
    body: 'We operate with urgency and purpose. Rapid execution, continuous iteration, and bold action turn our ideas into real-world impact.',
  },
]

export default function AboutUs() {
  return (
    <PageContainer>
      <Reveal>
        <PageHeading>About Us</PageHeading>
      </Reveal>
      <Reveal delay={120}>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/70">
          MOCYBORG is shaping a future where intelligent machines seamlessly integrate into the real world. From
          robots that take on the most demanding physical challenges to AI companions that understand and engage
          with people, we are redefining how humans and machines coexist. Our mission is to unlock new possibilities
          and create robots that elevate human potential and transform everyday life.
        </p>
      </Reveal>

      <Reveal>
        <PageHeading className="mt-24">Our Mission</PageHeading>
      </Reveal>
      <Reveal delay={120}>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/70">
          Our mission is to develop advanced robotic systems that expand the boundaries of human capability. The
          robots we create are designed not only to tackle the most demanding physical challenges, but also to
          support people in everyday life. Together, we are building a future where humans and machines work side by
          side to solve the world's most critical real-world problems.
        </p>
      </Reveal>

      <Reveal>
        <PageHeading className="mt-24">MOCYBORG Company Culture</PageHeading>
      </Reveal>
      <div className="mt-10 grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2">
        {culture.map((item, index) => (
          <Reveal key={item.title} delay={index * 60}>
            <div className="group">
              <h3 className="text-lg font-semibold text-white transition-colors duration-300">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{item.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </PageContainer>
  )
}
