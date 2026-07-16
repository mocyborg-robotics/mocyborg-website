import PageContainer from '../components/PageContainer'
import PageHeading from '../components/PageHeading'
import Reveal from '../components/Reveal'

const industries = [
  {
    title: 'Manufacturing',
    body: 'We understand the challenges of maintaining efficiency in fast-paced manufacturing environments. Our mobile cobots provide a flexible automation solution by combining robotic arms with autonomous mobility. This enables manufacturers to automate multiple tasks with a single system—reducing labor dependency, improving throughput, and ensuring consistent quality.',
  },
  {
    title: 'Food',
    body: 'Strong understanding of the operational challenges across the food supply chain. By integrating collaborative robots and automation, we help businesses improve efficiency, maintain consistent quality, and reduce waste—while removing repetitive and high-risk tasks from human workers.',
  },
  {
    title: 'Medical',
    body: 'We understand the strict requirements of the medical and laboratory sector, where cleanliness, precision, and reliability are essential. Our robotic solutions support safe and efficient operations by automating key processes while maintaining compliance with hygiene standards. Our systems improve productivity and reduce manual intervention in tasks such as sample transport, handling, processing, and inspection.',
  },
  {
    title: "3C's",
    body: 'We understand the challenges of the 3C sector—rapid product cycles, high precision requirements, and constant demand for efficiency. Our mobile cobots provide a flexible automation solution that integrates robotic arms with autonomous navigation. This allows manufacturers to streamline operations, reduce labor dependency, and improve consistency across production processes.',
  },
  {
    title: 'Property Management',
    body: 'Modern commercial properties demand more than cleanliness—they require efficiency, safety, and smart operations. Our mobile cobots support property management teams by automating facility workflows beyond traditional cleaning. A key use is cleaning atrium glass barriers in large buildings, maintaining clarity and safety while reducing manual work at height. These systems also serve as multi-purpose platforms within commercial environments, improving efficiency and consistency.',
  },
]

export default function Industries() {
  return (
    <PageContainer>
      <Reveal>
        <PageHeading>Our Industries</PageHeading>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((item, index) => (
          <Reveal key={item.title} delay={index * 80}>
            <div className="group">
              <div className="aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-white/[0.07] to-white/[0.01] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]" />
              <h3 className="mt-5 text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{item.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </PageContainer>
  )
}
