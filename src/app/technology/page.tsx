import type { Metadata } from 'next';
import GlassCard from '@/components/ui/GlassCard';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'OmniTest Nexus — Quality Intelligence Engine',
    description:
        "Discover OmniTest Nexus: AnnaiTech's proprietary Quality Intelligence methodology delivering 3x more stable code through failure clustering and live health dashboards.",
};

const problemStats = [
    { value: '90%', label: 'of SaaS products fail catastrophically under peak load' },
    { value: '65%', label: 'of production bugs trace to untested edge-cases' },
    { value: '4.2×', label: 'higher cost to fix a bug post-release vs. pre-merge' },
];

const methodSteps = [
    {
        step: '01',
        title: 'Failure Clustering',
        benefit: 'Reduce QA overhead by up to 40%',
        desc: 'Failures are grouped by root cause — not by symptom. Teams stop fire-fighting individual test failures and start eliminating entire categories of bugs, permanently.',
    },
    {
        step: '02',
        title: 'Predictive Bug Detection',
        benefit: 'Catch defects before they reach production',
        desc: 'OmniTest Nexus learns from your history. It warns engineers about high-risk code zones before they merge — not after your users notice the outage.',
    },
    {
        step: '03',
        title: 'Live Health Dashboards',
        benefit: 'Give leads full visibility, always',
        desc: 'Real-time coverage telemetry and failure heatmaps replace gut-feel with data. Engineering leads make confident release decisions based on live system health, not hope.',
    },
    {
        step: '04',
        title: 'CI/CD Quality Gate',
        benefit: 'Ship confidently on every merge',
        desc: 'Plugs directly into GitHub Actions, GitLab, and Jenkins. Unstable code is automatically blocked from production — so your team ships fast without sacrificing stability.',
    },
];

const impactCards = [
    { value: '3×', label: 'More Stable Code', desc: 'Measured by post-release defect density versus industry-standard delivery. Fewer hotfixes, fewer incidents.' },
    { value: '40%', label: 'QA Overhead Reduction', desc: 'Teams spend less time chasing noise and more time shipping features that matter to customers.' },
    { value: '0', label: 'Downtime Deployments', desc: 'Blue/green release strategies and automated health-gate rollbacks mean every merge is safe to ship.' },
];

export default function TechnologyPage() {
    return (
        <>
            {/* Hero */}
            <section className="pt-10 pb-16 text-center" style={{ background: '#fff' ,padding:'20px'}}>
                <div className="container-lg">
                    <span
                        className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-6"
                        style={{ border: '1px solid rgba(142,45,226,0.4)', color: 'var(--purple)' }}
                    >
                        Proprietary Technology
                    </span>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-5 text-black" style={{ fontFamily: "'Lora', serif" ,padding:'10px 0 10px 0'}}>
                        Predictive Quality<br />
                        <span style={{ color: 'var(--purple)' }}>Intelligence Engine.</span>
                    </h1>
                    <p  style={{ color: 'black',textAlign:'center',paddingTop:'10px',fontWeight:'bold'}}>
                        OmniTest Nexus goes beyond test automation — it learns from every failure,
                        predicts the next one, and gives your team the confidence to ship faster.
                    </p>
                </div>
            </section>

            {/* The Problem */}
            <section className="section-padding pt-8" style={{ background: '#fff' ,padding:'20px' }}>
                <div className="container-lg">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: '#ef4444' ,paddingBottom:'10px' }}>
                                The Problem
                            </p>
                            <h2 className="text-3xl sm:text-4xl font-bold text-black mb-5" style={{ fontFamily: "'Lora', serif" }}>
                                Why 90% of SaaS Products Fail Under Load
                            </h2>
                            <div style={{ color:'black' }}>
                                <p>
                                    Modern software teams ship fast. But speed without structured quality
                                    produces brittle systems. The majority of production outages trace to
                                    edge-cases that were never in the test suite — because teams test the
                                    happy path, not the real world.
                                </p>
                                <br/>
                                <p>
                                    Manual QA doesn&apos;t scale. Undifferentiated automated tests generate false
                                    confidence. Neither approach learns from failure — and without learning,
                                    the same bugs resurface, release after release.
                                </p>
                            </div>
                        </div>
                       <div className="space-y-4">
  {problemStats.map((s, index) => (
    <div
      key={s.label}
      className={`
        problemStats-card
        flex
        items-center
        gap-4
        p-5
        rounded-xl
        border-2
        transition-all
        margin: revert-layer;
        duration-300
        hover:shadow-lg
        hover:-translate-y-1
        cursor-pointer
        ${
          index % 3 === 0
            ? "border-white"
            : index % 3 === 1
            ? "border-purple-600"
            : "border-orange-400"
        }
      `}
      style={{ background: "#fff" }}
    >
      <span
        className="text-2xl sm:text-3xl font-bold shrink-0"
        style={{ fontFamily: "'Lora', serif", color: 'var(--purple)' }}
      >
        {s.value}
      </span>

      <p className="text-sm font-medium" style={{ color: 'var(--text-dark)' }}>
        {s.label}
      </p>
    </div>
  ))}
</div>
                    </div>
                </div>
            </section>

            {/* The Solution */}
            <section
                className="section-padding"
                style={{  background: '#fff' }}
            >
                <div className="container-lg">
                    <div className="text-center mb-12">
                        <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: 'var(--purple)' }}>
                            The Solution
                        </p>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black" style={{ fontFamily: "'Lora', serif" ,padding:'10px 0 10px 0' }}>
                            The OmniTest Nexus Methodology
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {methodSteps.map((step) => (
                            <div key={step.step} className="dark-card p-6" style={{padding:'20px'}}>
                                <div className="flex items-start gap-4">
                                    <span className="text-2xl font-bold shrink-0" 
                                    style={{ fontFamily: "'Lora', serif", color: 'var(--purple)' ,padding:'20px' }}>
                                        {step.step}
                                    </span>
                                    <div>
                                        <h3 className="text-base sm:text-lg font-bold text-white mb-1" style={{ fontFamily: "'Lora', serif" }}>
                                            {step.title}
                                        </h3>
                                        <p className="text-sm font-bold mb-2" style={{ color: '#BF7FFF', letterSpacing: '0.01em' }}>
                                            {step.benefit}
                                        </p>
                                        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                                            {step.desc}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* The Impact */}
            <section className="section-padding" style={{ background: '#fff' }}>
                <div className="container-lg">
                    <div className="text-center mb-12">
                        <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: 'var(--purple)' ,padding:'10px 0 10px 0'}}>
                            The Impact
                        </p>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black" style={{ fontFamily: "'Lora', serif" ,padding:'10px' }}>
                            What It Means for Your Product
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {impactCards.map((card) => (
                            <div key={card.label} className="dark-card p-8 text-center" style={{padding:'10px'}}>
                                <div className="text-5xl font-bold mb-2" style={{ fontFamily: "'Lora', serif", color: 'var(--purple)' ,padding:'20px'}}>
                                    {card.value}
                                </div>
                                <h3 className="text-lg font-bold text-white mb-3" style={{ fontFamily: "'Lora', serif" }}>{card.label}</h3>
                                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{card.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding pt-0" style={{ background: '#fff' }}>
                <div className="container-lg flex flex-col md:flex-row items-center justify-between gap-8">
                    <h2 className="text-2xl sm:text-3xl font-bold text-black" style={{ fontFamily: "'Lora', serif" }}>
                        See OmniTest Nexus in Action
                    </h2>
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
  ">
                        Request a Demo
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M1 8h14M8 1l7 7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </Link>
                </div>
            </section>
        </>
    );
}
