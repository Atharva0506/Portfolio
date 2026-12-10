import Link from 'next/link'

import Intro from '@/components/intro'
import Timeline from '@/components/timeline'
import Skills from '@/components/skills'
import RecentPosts from '@/components/recent-posts'
import RecentProjects from '@/components/recent-projects'
import RecentContributions from '@/components/recent-contributions'
import AnimatedSection from '@/components/animated-section'
import FAQSection from '@/components/faq-section'
import Services from '@/components/services'
import ContactOptions from '@/components/contact-options'

const faqItems = [
  {
    question: 'What do you specialize in?',
    answer:
      'Backend and AI engineering: Python and FastAPI services, LLM applications with LangChain and LangGraph (RAG, multi-agent pipelines, streaming, model fallback), Go services, and the CI/CD and Docker work needed to ship them. I also work on EVM smart-contract frontends from my Google Summer of Code project.'
  },
  {
    question: 'Are you available for full-time roles?',
    answer:
      'Yes. I completed my MCA in July 2026 and Google Summer of Code in November 2026, and I can join immediately. I am based in Pune, India, and open to remote, hybrid or on-site roles.'
  },
  {
    question: 'Do you take freelance or consulting projects?',
    answer:
      'Yes: AI features (RAG, agents, chat), backend APIs, and deployment or CI/CD setup. Send me a short description of the project, the timeline and what success looks like, and I will reply with questions or a plan.'
  },
  {
    question: 'What did you do in Google Summer of Code 2026?',
    answer:
      'I worked with AOSSIE and Stability Nexus on Chainvoice, an on-chain invoicing app. I replaced its broken privacy layer with in-browser ECIES encryption and an on-chain hash, built the ThruBox encrypted relay in Go with a TypeScript SDK, and shipped Chainvoice v2.0.0 to Base and Polygon mainnet. I completed the program and stayed on as a volunteer maintainer.'
  },
  {
    question: 'How can I contact you?',
    answer:
      'Email atharvan.coder@gmail.com, message me on LinkedIn, or use the contact form on this site. My résumé is linked at the top of every page.'
  }
]

export default function Home() {
  return (
    <section className='pb-24 pt-24 md:pt-32'>
      <div className='container max-w-3xl'>
        <AnimatedSection delay={0} animation='fade-up'>
          <Intro />
        </AnimatedSection>

        <AnimatedSection delay={50} animation='fade-up'>
          <RecentProjects />
        </AnimatedSection>

        <AnimatedSection delay={50} animation='fade-up'>
          <Timeline />
        </AnimatedSection>

        <AnimatedSection delay={100} animation='fade-up'>
          <div className='pt-24'>
            <Services />
          </div>
        </AnimatedSection>

        <AnimatedSection delay={100} animation='fade-up'>
          <Skills />
        </AnimatedSection>

        <AnimatedSection delay={100} animation='fade-up'>
          <RecentPosts />
        </AnimatedSection>

        <AnimatedSection delay={100} animation='fade-up'>
          <RecentContributions />
        </AnimatedSection>

        <AnimatedSection delay={100} animation='fade-up'>
          <FAQSection items={faqItems} />
        </AnimatedSection>

        <AnimatedSection delay={100} animation='fade-up'>
          <section id='contact' className='scroll-mt-28 pt-24'>
            <h2 className='title mb-3'>Let&apos;s Work Together</h2>
            <p className='mb-8 text-muted-foreground'>
              Hiring for a backend or AI role, or have a project in mind? Email
              is the fastest way to reach me.
            </p>
            <ContactOptions showForm />
            <p className='mt-6 text-sm text-muted-foreground'>
              Prefer a form?{' '}
              <Link
                href='/contact'
                className='text-foreground underline underline-offset-4'
              >
                Send a message
              </Link>
              .
            </p>
          </section>
        </AnimatedSection>
      </div>
    </section>
  )
}
