import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Industry Solutions — Fintech, SaaS, Enterprise',
    description:
        'AnnaiTech Solutions delivers precision engineering across Fintech, SaaS, and Enterprise. Discover how we solve industry-specific challenges.',
};

const industries = [
    {
        id: 'fintech',
        badge: '01',
        label: 'Fintech',
        title: 'High-Stakes Engineering for Financial Products',
        subtitle: 'Security · Compliance · Transactional Integrity',
        description:
            'Financial platforms live and die by trust. A single data breach, a missed regulatory requirement, or one double-write transaction can end a fintech company. We engineer with compliance and adversarial thinking built in from day zero.',
        capabilities: [
            'PCI-DSS and SOC 2 compliance architecture',
            'End-to-end encryption and zero-trust network design',
            'Transactional integrity with idempotency guarantees',
            'Real-time fraud pattern detection integration',
            'Regulatory reporting pipelines (GDPR, CCPA)',
            'High-availability payment infrastructure (99.99% SLA)',
        ],
        outcomes: [
            { metric: '99.99%', label: 'Payment Uptime' },
            { metric: '0', label: 'Security Incidents' },
            { metric: '<100ms', label: 'Transaction P99' },
        ],
    },
    {
        id: 'saas',
        badge: '02',
        label: 'SaaS',
        title: 'Ship Fast. Break Nothing.',
        subtitle: 'Velocity · Stability · Feature Confidence',
        description:
            "SaaS companies need to move at startup speed without accumulating technical debt that will cripple them at Series B. We implement the engineering infrastructure that allows rapid feature deployment without sacrificing core stability.",
        capabilities: [
            'Feature flag infrastructure for zero-risk releases',
            'Multi-tenant architecture with tenant isolation guarantees',
            'Automated load testing integrated into PR workflows',
            'API versioning and backward-compatibility enforcement',
            'Subscription and metered billing backend engineering',
            'Observability-first architecture for rapid incident response',
        ],
        outcomes: [
            { metric: '3×', label: 'Release Frequency' },
            { metric: '90%', label: 'Bug Reduction' },
            { metric: '0-downtime', label: 'Deployments' },
        ],
    },
    {
        id: 'enterprise',
        badge: '03',
        label: 'Enterprise',
        title: 'From Legacy Monolith to Cloud-Native.',
        subtitle: 'Modernization · Microservices · Migration',
        description:
            "Enterprises carry decades of technical decisions as debt. Modernizing doesn't mean rewriting everything — it means strategic decomposition, reducing risk at each step. We specialize in incremental migration strategies that keep production stable throughout.",
        capabilities: [
            'Legacy system audit and decomposition roadmapping',
            'Strangler-fig and domain-driven migration strategies',
            'Cloud-native microservices architecture on Kubernetes',
            'Event-driven architecture with Kafka and event sourcing',
            'API gateway and service mesh design (Istio, Kong)',
            'Hybrid-cloud and multi-cloud transition planning',
        ],
        outcomes: [
            { metric: '60%', label: 'Infra Cost Reduction' },
            { metric: '10×', label: 'Deploy Frequency' },
            { metric: '0', label: 'Outages During Migration' },
        ],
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

export default function IndustriesPage() {
    return (
        <>
            {/* Hero */}
            <section className="pt-10 pb-16 text-center" style={{ background: '#fff' ,padding:'20px'}}>
                <div className="container-lg">
                    <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: 'var(--purple)',}}>
                        Industry Solutions
                    </p>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-5 text-black" style={{ fontFamily: "'Lora', serif",padding:'10px 0 10px 0' }}>
                        Universal Principles.<br />
                        <span style={{ color: 'var(--purple)' }}>Industry-Specific Expertise.</span>
                    </h1>
                    <p  style={{ color: 'black' }}>
                        Our engineering foundations apply across sectors. But the details — compliance,
                        scale, risk profile — are where we go deep.
                    </p>
                </div>
            </section>

            {/* Industry Panels */}
            <section className="section-padding pt-8" style={{ background: '#fff', padding:'20px' }}>
                <div className="container-lg space-y-8" >
                    {industries.map((industry) => (
                        <div style={{paddingBottom:'20px'}}>
                        <div key={industry.id} id={industry.id} className="dark-card p-6 sm:p-10 relative overflow-hidden" >
                            {/* Background badge */}
                            <span
                                className="absolute top-4 right-6 text-8xl font-bold pointer-events-none select-none"
                                style={{ opacity: 0.04, color: 'var(--purple)', fontFamily: "'Lora', serif" }}
                            >
                                {industry.badge}
                            </span>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start relative" style={{padding:'20px',background:'#fff'}}>
                                {/* Left */}
                                <div>
                                    <div className="flex items-center gap-3 mb-4">
                                        <span className="text-xs font-bold tracking-widest" style={{ color: 'var(--purple)' }}>
                                            {industry.badge}
                                        </span>
                                        <span
                                            className="text-xs font-semibold px-3 py-1 rounded-full"
                                            style={{ border: '1px solid rgba(142,45,226,0.3)', color: 'var(--purple)' }}
                                        >
                                            {industry.label}
                                        </span>
                                    </div>
                                    <h2 className="text-2xl sm:text-3xl font-bold text-black mb-2" style={{ fontFamily: "'Lora', serif" }}>
                                        {industry.title}
                                    </h2>
                                    <p className="text-sm font-semibold mb-4" style={{ color: 'var(--purple)' }}>
                                        {industry.subtitle}
                                    </p>
                                    <p className="text-sm leading-relaxed mb-6" style={{ color: 'black' }}>
                                        {industry.description}
                                    </p>
                                    {/* Outcome metrics */}
                                    <div className="flex gap-6 flex-wrap">
                                        {industry.outcomes.map((o) => (
                                            <div key={o.label} className="text-center">
                                                <div className="text-xl sm:text-2xl font-bold" style={{ fontFamily: "'Lora', serif", color: 'var(--purple)' }}>
                                                    {o.metric}
                                                </div>
                                                <div className="text-xs text-black">{o.label}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Right — capabilities */}
                                <div>
                                    <p className="text-xs font-semibold tracking-widest uppercase mb-4 text-black">Capabilities</p>
                                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                                        {industry.capabilities.map((cap) => (
                                            <li key={cap} className="flex items-start gap-3 text-sm" style={{ color: 'black'  }}>
                                                <CheckIcon />
                                                {cap}
                                            </li>
                                        ))}
                                    </ul>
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
                            Don&apos;t see your industry?
                        </h2>
                        <p className="text-sm sm:text-base" style={{ color: 'black' }}>
                            Our engineering principles are universal. Let&apos;s discuss how they apply to your domain.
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
                        Start a Conversation
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M1 8h14M8 1l7 7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </Link>
                </div>
            </section>
        </>
    );
}
