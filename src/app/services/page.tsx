import type { Metadata } from 'next';
import GlassCard from '@/components/ui/GlassCard';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Services',
    description:
        'Full-Stack Product Engineering, Quality Intelligence Systems, and Cloud Infrastructure & DevOps from AnnaiTech Solutions.',
};
const techStacks = [
  { label: 'Node.js', color: '#68a063' },
  { label: 'Go', color: '#00ACD7' },
  { label: 'Rust', color: '#CE422B' },
  { label: 'React', color: '#61DAFB' },
  { label: 'Next.js', color: '#fff' },
  { label: 'TypeScript', color: '#3178C6' },
  { label: 'PostgreSQL', color: '#336791' },
  { label: 'Redis', color: '#DC382C' },
  { label: 'Kubernetes', color: '#326CE5' },
  { label: 'AWS', color: '#FF9900' },
  { label: 'Azure', color: '#0089D6' },
  { label: 'GCP', color: '#4285F4' },
  { label: 'Terraform', color: '#7B42BC' },
  { label: 'Playwright', color: '#2EAD33' },
  { label: 'GitHub Actions', color: '#fff' },
];
const services = [
    {
        id: 'fullstack',
        badge: '01',
        title: 'Full-Stack Product Engineering',
        tagline: 'From data layer to user interface — we own the entire stack.',
        description:
            'We design, architect, and deliver complete digital products. Our engineers write production-grade code across every layer, specializing in systems that scale gracefully and fail gracefully.',
        points: [
            'High-performance backends with Node.js, Go, and Rust',
            'Reactive, accessible front-ends using Next.js and React',
            'RESTful and GraphQL API design with OpenAPI documentation',
            'Database architecture: PostgreSQL, Redis, MongoDB',
            'Microservices and monorepo engineering patterns',
            'End-to-end type safety with TypeScript',
        ],
        stack: ['Node.js', 'Go', 'Rust', 'Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Redis'],
    },
    {
        id: 'quality',
        badge: '02',
        title: 'Quality Intelligence Systems',
        tagline: 'Stop testing. Start learning from failures.',
        description:
            'We transition engineering teams from manual, reactive QA into intelligent, automated coverage systems. Our methodology — the OmniTest Nexus approach — classifies failure patterns and predicts defects before they merge.',
        points: [
            'Transitioning manual QA to AI-assisted automated intelligence',
            'Failure clustering to identify root-cause patterns across test suites',
            'Predictive bug detection using execution history analysis',
            'Live health dashboards with real-time test coverage telemetry',
            'Integration into existing CI/CD pipelines (GitHub Actions, Jenkins)',
            'Playwright, Cypress, Vitest, and pytest suite engineering',
        ],
        stack: ['Playwright', 'Cypress', 'Vitest', 'pytest', 'GitHub Actions', 'OmniTest Nexus'],
    },
    {
        id: 'cloud',
        badge: '03',
        title: 'Cloud Infrastructure & DevOps',
        tagline: 'Infrastructure that disappears — so your product can shine.',
        description:
            'We architect cloud-native infrastructure designed for resilience, observability, and zero-downtime deployments. Our DevOps practices harden your delivery pipeline so every merge is safe to ship.',
        points: [
            'Multi-cloud architecture on AWS, Azure, and GCP',
            'Kubernetes cluster design, Helm chart authoring, and GitOps',
            'CI/CD pipeline hardening with rollback and canary strategies',
            'Infrastructure-as-Code with Terraform and Pulumi',
            'Observability stacks: Datadog, Prometheus, Grafana, OpenTelemetry',
            '0-downtime deployment strategies (blue/green, feature flags)',
        ],
        stack: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Terraform', 'Helm', 'Datadog', 'GitHub Actions'],
    },
];

function CheckIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 mt-0.5">
            <circle cx="8" cy="8" r="8" fill="#8E2DE2" opacity="0.2" />
            <path d="M5 8l2 2 4-4" stroke="#8E2DE2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export default function ServicesPage() {
    return (
        <>
            {/* Hero */}
            <section className="pt-10 pb-16 text-center" style={{ background: '#fff',padding:'20px ' }}>
                <div className="container-lg">
                    <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: 'var(--purple)' }}>
                        Our Expertise
                    </p>
                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-5 text-black" style={{ fontFamily: "'Lora', serif",paddingTop:'10px' }}>
                        Built for Scale.<br />
                        <span style={{ color: 'var(--purple)' }}>Engineered for Reliability.</span>
                    </h1>
                    <p  style={{ color: 'var(--text-muted-dark)',textAlign:'center',paddingTop:'10px',fontWeight:'bold'}}>
                        We don&apos;t offer generic development packages. We deliver precision-engineered
                        solutions tailored to your architecture, team, and growth trajectory.
                    </p>
                </div>
            </section>

            {/* Service Panels */}
            <section className="section-padding pt-8" style={{ background: '#fff' ,padding:'10px 0 20px 0' }}>
                <div className="container-lg space-y-8">
                    {services.map((svc) => (
                        <div style={{paddingBottom:'20px'}}>
                        <div key={svc.id} id={svc.id} className="dark-card p-6 sm:p-10 relative overflow-hidden">
                            {/* Background badge number */}
                            <span
                                className="absolute top-4 right-6 text-8xl font-black pointer-events-none select-none"
                                style={{ opacity: 0.04, color: 'var(--purple)', fontFamily: "'Lora', serif" ,padding:'20px' }}
                            >
                                {svc.badge}
                            </span>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start relative" style={{padding:'20px',background:'#fff'}}>
                                {/* Left */}
                                <div>
                                    <span className="text-xs font-bold tracking-widest" style={{ color: 'var(--purple)' ,padding:'20px',}}>{svc.badge}</span>
                                    <h2 className="text-2xl sm:text-3xl font-bold text-black     mt-2 mb-2" style={{ fontFamily: "'Lora', serif" }}>
                                        {svc.title}
                                    </h2>
                                    <p className="text-sm font-semibold mb-4" style={{ color: 'var(--purple)' }}>
                                        {svc.tagline}
                                    </p>
                                    <p className="text-base leading-relaxed mb-6"         style={{ color: "var(--text-muted-dark)",fontWeight:'bold',fontSize:'13px',paddingBottom:'20px' }}
>
                                        {svc.description}
                                    </p>
                                    <Link style={{padding:'!10px'}}
                                        href="/contact"
                                          className="
    /* 15px Padding on all sides */
   !p-[15px]
    
    /* Layout & Alignment */
    inline-flex
    items-center
    gap-[8px]
    w-fit
    no-underline
    
    /* Typography & Shape */
    text-[13px]
    font-semibold
    text-white
    rounded-[4px]
    
    /* Base Background (Your Specific Purple) */
    bg-[#8E2DE2]
    
    /* Hover Color & Effect Change */
    transition-all
    duration-300
    cursor-pointer
    hover:bg-gradient-to-r
    hover:from-orange-500
    hover:to-yellow-400
    hover:text-black
    hover:scale-105
    hover:shadow-lg
  "
                                >
                                        Talk to Our Team
                                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                    </Link>
                                </div>

                                {/* Right */}
                                <div>
                                    <ul className="space-y-3 mb-6">
                                        {svc.points.map((pt) => (
                                            <li key={pt} className="flex items-start gap-3 text-sm" style={{ color: "var(--text-muted-dark)",fontWeight:'bold'}}>
                                                <CheckIcon />
                                                {pt}
                                            </li>
                                        ))}
                                    </ul>
                                    <div>
                                        <p className="text-xs font-semibold tracking-widest uppercase mb-3 text-black" style={{padding:'10px'}}>Tech Stack</p>
                                        <div className="tech-logo-grid">
                                            {svc.stack.map((tech) => (
                                                <span
      key={tech}
      className="tech-logo"
    >
      <span
        className="
          w-3 h-3
          rounded-full
          inline-block
          flex-shrink-0
          transition-all
          duration-300
          group-hover:scale-125
          group-hover:ring-4
          group-hover:ring-orange-200
        "
      />
                                                    <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--purple)', display: 'inline-block', flexShrink: 0 ,color:'black'}} />
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding pt-4" style={{ background: '#fff' }}>
                <div className="container-lg flex flex-col md:flex-row items-center justify-between gap-8">
                    <div>
                        <h2 className="text-2xl sm:text-4xl font-bold text-black mb-2" style={{ fontFamily: "'Lora', serif" }}>
                            Not sure which service fits?
                        </h2>
                        <p className="text-sm sm:text-base"   style={{ color: "var(--text-muted-dark)",fontWeight:'bold' }}>
                            We&apos;ll architect a solution together. Book a free 30-min engineering consult.
                        </p>
                    </div>
                    <Link href="/contact" 
                    className="
    /* 15px Padding on all sides */
   !p-[15px]
    
    /* Layout & Alignment */
    inline-flex
    items-center
    gap-[8px]
    w-fit
    no-underline
    
    /* Typography & Shape */
    text-[13px]
    font-semibold
    text-white
    rounded-[4px]
    
    /* Base Background (Your Specific Purple) */
    bg-[#8E2DE2]
    
    /* Hover Color & Effect Change */
    transition-all
    duration-300
    cursor-pointer
    hover:bg-gradient-to-r
    hover:from-orange-500
    hover:to-yellow-400
    hover:text-black
    hover:scale-105
    hover:shadow-lg
  "
                                >
                        Book a Free Consult
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M1 8h14M8 1l7 7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </Link>
                </div>
            </section>
        </>
    );
}
