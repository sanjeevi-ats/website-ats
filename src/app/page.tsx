'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import slide1 from '../components/Assests/slide1.jpg';
import slide2 from '../components/Assests/slide.jpg';
import slide3 from '../components/Assests/slid3.jpg';
import back from '../components/Assests/quotepost.png'
import footer from '../components/Assests/footer-widgets-bg.png'
// import footer2 from '../components/Assests/top-shape.png'

import { StaticImageData } from 'next/image'

/* ─── SVG Icons ──────────────────────────────────────────────── */
function IconArrow({ className = '' }: { className?: string }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M1 9h16M9 1l8 8-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

interface HeroSlide {
  background: StaticImageData
  badge: string
  heading: string
  body: string
  cta: {
    label: string
    href: string
  }
  visual: React.ReactNode
}
/* Industry icons */
function IconFintech() {
  return (
    <svg width="34" height="34" viewBox="0 0 32 32" fill="none">
      <rect x="4" y="10" width="24" height="16" rx="3" stroke="#8E2DE2" strokeWidth="1.8" />
      <path d="M4 15h24" stroke="#8E2DE2" strokeWidth="1.8" />
      <circle cx="10" cy="21" r="2" fill="#8E2DE2" opacity="0.7" />
    </svg>
  );
}
function IconSaaS() {
  return (
    <svg width="34" height="34" viewBox="0 0 32 32" fill="none">
      <rect x="5" y="5" width="22" height="14" rx="2" stroke="#8E2DE2" strokeWidth="1.8" />
      <path d="M11 19v4M21 19v4M8 27h16" stroke="#8E2DE2" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
function IconEnterprise() {
  return (
    <svg width="34" height="34" viewBox="0 0 32 32" fill="none">
      <rect x="4" y="12" width="10" height="16" stroke="#8E2DE2" strokeWidth="1.8" />
      <rect x="14" y="6" width="14" height="22" stroke="#8E2DE2" strokeWidth="1.8" />
      <path d="M7 16h4M7 20h4M17 10h8M17 14h8M17 18h8" stroke="#8E2DE2" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}
function IconHealthcare() {
  return (
    <svg width="34" height="34" viewBox="0 0 32 32" fill="none">
      <rect x="5" y="5" width="22" height="22" rx="3" stroke="#8E2DE2" strokeWidth="1.8" />
      <path d="M16 10v12M10 16h12" stroke="#8E2DE2" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
function IconEcommerce() {
  return (
    <svg width="34" height="34" viewBox="0 0 32 32" fill="none">
      <path d="M4 6h3l3 14h14l2-10H10" stroke="#8E2DE2" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="13" cy="24" r="2" fill="#8E2DE2" opacity="0.7" />
      <circle cx="22" cy="24" r="2" fill="#8E2DE2" opacity="0.7" />
    </svg>
  );
}
function IconAI() {
  return (
    <svg width="34" height="34" viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="6" stroke="#8E2DE2" strokeWidth="1.8" />
      <path d="M16 4v4M16 24v4M4 16h4M24 16h4" stroke="#8E2DE2" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="16" cy="16" r="2" fill="#8E2DE2" />
    </svg>
  );
}

/* Why icons */
function IconOwnership() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="14" r="6" stroke="#8E2DE2" strokeWidth="2" />
      <path d="M8 34c0-6.627 5.373-12 12-12s12 5.373 12 12" stroke="#8E2DE2" strokeWidth="2" strokeLinecap="round" />
      <path d="M28 6l2 2 4-4" stroke="#8E2DE2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconProcess() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="12" stroke="#8E2DE2" strokeWidth="2" />
      <path d="M20 12v8l5 3" stroke="#8E2DE2" strokeWidth="2" strokeLinecap="round" />
      <circle cx="20" cy="20" r="2" fill="#8E2DE2" />
    </svg>
  );
}
function IconTransform() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
      <path d="M8 32L20 8l12 24" stroke="#8E2DE2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 24h16" stroke="#8E2DE2" strokeWidth="2" strokeLinecap="round" />
      <circle cx="20" cy="8" r="3" fill="#8E2DE2" opacity="0.4" />
    </svg>
  );
}

/* Service icons */
function IconStack() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <rect x="2" y="8" width="24" height="5" rx="2" stroke="#8E2DE2" strokeWidth="1.8" />
      <rect x="2" y="15" width="24" height="5" rx="2" stroke="#8E2DE2" strokeWidth="1.8" opacity="0.6" />
      <rect x="2" y="3" width="24" height="3" rx="1.5" fill="#8E2DE2" opacity="0.3" />
    </svg>
  );
}
function IconShield() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path d="M14 3L4 7v8c0 5 4 9 10 10 6-1 10-5 10-10V7L14 3z" stroke="#8E2DE2" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9 14l3 3 7-7" stroke="#8E2DE2" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconCloud() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path d="M20 19H8A5 5 0 018 9h.5A7 7 0 0121 12v1a4 4 0 01-1 8z" stroke="#8E2DE2" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

/* ─── Data ───────────────────────────────────────────────────── */
 const heroSlides: HeroSlide[] = [
  {
    background: slide1,
    badge: 'Engineering Excellence · Since 2024',
    heading: 'Engineering Resilience for the Modern Enterprise.',
    body: 'We build systems that outlast trends — engineered for precision, resilience, and intelligent quality from the ground up.',
    cta: { label: 'EXPLORE SERVICES', href: '/services' },
    visual: (
      <div className="relative flex items-center justify-center">
        <div style={{ width: 220, height: 220, position: 'relative' }}>
          <svg viewBox="0 0 220 220" fill="none" width="220" height="220">
            <polygon points="110,10 200,55 200,165 110,210 20,165 20,55" stroke="#bea206" strokeWidth="2" fill="rgba(142,45,226,0.06)" />
            <polygon points="110,30 180,67.5 180,152.5 110,190 40,152.5 40,67.5" stroke="#bea206" strokeWidth="1" fill="rgba(142,45,226,0.04)" opacity="0.5" />
          </svg>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}>
            <p style={{ fontFamily: "'Lora',serif", fontSize: '0.7rem', letterSpacing: '0.1em', color: '#fff', textTransform: 'uppercase' }}>AnnaiTech</p>
            <p style={{ fontFamily: "'Lora',serif", fontSize: '1.5rem', fontWeight: 700, color: '#fff', lineHeight: 1.1, textAlign: 'center' }}>Quality<br />Intelligence</p>
            <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: '0.65rem', color: '#bea206', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>ENGINEERING 2024</p>
          </div>
        </div>
        <svg style={{ position: 'absolute', top: 8, right: 0 }} width="20" height="20" viewBox="0 0 20 20" fill="#bea206">
          <path d="M10 0l2 8 8 2-8 2-2 8-2-8-8-2 8-2z" />
        </svg>
        <svg style={{ position: 'absolute', bottom: 12, left: 4 }} width="14" height="14" viewBox="0 0 14 14" fill="#bea206" opacity="0.5">
          <path d="M7 0l1.5 5.5L14 7l-5.5 1.5L7 14 5.5 8.5 0 7l5.5-1.5z" />
        </svg>
      </div>

    ),
  },

  {
    background: slide2, // ✅ YOU MISSED THIS
    badge: 'OmniTest Nexus · AI-Powered QA',
    heading: 'Stop Testing. Start Learning from Failures.',
    body: 'Our proprietary Quality Intelligence engine classifies failure patterns and predicts defects before a single line merges to production.',
    cta: { label: 'EXPLORE OMNITEST', href: '/technology' },
    visual: (
    <div className="flex items-center justify-center">
        <svg width="200" height="200" viewBox="0 0 180 180" fill="none">
          <circle cx="90" cy="90" r="80" stroke="#bea206" strokeWidth="1.5" opacity="0.2" />
          <circle cx="90" cy="90" r="60" stroke="#bea206" strokeWidth="1.5" opacity="0.3" />
          <circle cx="90" cy="90" r="40" stroke="#bea206" strokeWidth="1.5" opacity="0.5" />
          <circle cx="90" cy="90" r="18" fill="#bea206" stroke="#bea206" strokeWidth="2" />
          <circle cx="90" cy="10" r="6" fill="#bea206" />
          <circle cx="170" cy="90" r="4" fill="#bea206" opacity="0.5" />
          <circle cx="90" cy="170" r="4" fill="#bea206" opacity="0.3" />
          <text x="90" y="95" textAnchor="middle" fill="white" fontSize="11" fontFamily="Montserrat" fontWeight="700">OmniTest</text>
        </svg>
      </div>

    ),
  },

  {
    background: slide3, // ✅ YOU MISSED THIS
    badge: 'Cloud · AWS · Azure · GCP',
    heading: 'Architecting High-Scale Software for Global Reach.',
    body: 'Cloud-native infrastructure designed for resilience, observability, and zero-downtime deployments.',
    cta: { label: 'EXPLORE CLOUD', href: '/services#cloud' },
    visual: (
      <svg width="220" height="200" viewBox="0 0 220 200" fill="none">
        <path d="M140 120H80a30 30 0 010-60h2A50 50 0 01170 88v2a30 30 0 01-30 30z" stroke="#bea206" strokeWidth="2" fill="rgba(142,45,226,0.08)" />
        <path d="M90 120v25M110 120v35M130 120v25" stroke="#bea206" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
        <circle cx="90" cy="150" r="5" fill="#bea206" opacity="0.8" />
        <circle cx="110" cy="160" r="5" fill="#bea206" />
        <circle cx="130" cy="150" r="5" fill="#bea206" opacity="0.8" />
        <rect x="60" y="155" width="28" height="14" rx="4" fill="#fff" stroke="#bea206" strokeWidth="1" />
        <text x="74" y="165" textAnchor="middle" fill="#bea206" fontSize="7" fontFamily="Montserrat" fontWeight="700">AWS</text>
        <rect x="97" y="165" width="28" height="14" rx="4" fill="#fff" stroke="#bea206" strokeWidth="1" />
        <text x="111" y="175" textAnchor="middle" fill="#bea206" fontSize="7" fontFamily="Montserrat" fontWeight="700">Azure</text>
        <rect x="132" y="155" width="28" height="14" rx="4" fill="#fff" stroke="#bea206" strokeWidth="1" />
        <text x="146" y="165" textAnchor="middle" fill="#bea206" fontSize="7" fontFamily="Montserrat" fontWeight="700">GCP</text>
      </svg>
    ),
  },
];
const industries = [
  { icon: <IconFintech />, title: 'FinTech', desc: 'Compliance-grade systems, real-time payments, and fraud detection at scale.' },
  { icon: <IconSaaS />, title: 'SaaS', desc: 'Multi-tenant architectures, feature velocity, and scalable subscription platforms.' },
  { icon: <IconEnterprise />, title: 'Enterprise', desc: 'Large-scale digital transformation and legacy modernisation programs.' },
  { icon: <IconHealthcare />, title: 'Healthcare', desc: 'HIPAA-ready infrastructure, clinical data pipelines, and patient-facing apps.' },
  { icon: <IconEcommerce />, title: 'E-Commerce', desc: 'High-throughput inventory systems, cart flows, and A/B test infrastructure.' },
  { icon: <IconAI />, title: 'AI / Deep Tech', desc: 'ML pipeline engineering, model serving infrastructure, and AI-augmented products.' },
];

const services = [
  { icon: <IconStack />, title: 'Full-Stack Product Engineering', desc: 'High-performance backends in Node.js, Go & Rust. Reactive frontends in Next.js & React.', href: '/services#fullstack' },
  { icon: <IconShield />, title: 'Quality Intelligence Systems', desc: 'Automated test intelligence, failure clustering, and predictive bug detection powered by OmniTest Nexus.', href: '/services#quality' },
  { icon: <IconCloud />, title: 'Cloud Infrastructure & DevOps', desc: 'AWS · Azure · GCP. Kubernetes orchestration and hardened CI/CD pipelines with zero-downtime strategies.', href: '/services#cloud' },
];

const whyItems = [
  { icon: <IconOwnership />, title: 'Extreme Ownership', desc: 'We take full accountability for every system we touch — from architecture decisions to on-call incident response.' },
  { icon: <IconProcess />, title: 'Process-Driven Excellence', desc: 'Every delivery follows our battle-tested engineering standard — the benchmark for quality and reliability.' },
  { icon: <IconTransform />, title: 'Strategic Transformation', desc: 'We partner with your leadership to align technology investments with business growth, fostering long-term innovation.' },
];

/* Tech stack groups with SVG-colored dots */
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

/* ─── Hero Carousel ──────────────────────────────────────────── */
function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % heroSlides.length), 5000);
    return () => clearInterval(t);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + heroSlides.length) % heroSlides.length);
  const next = () => setCurrent((c) => (c + 1) % heroSlides.length);

  return (
  <section 
    className="relative min-h-[calc(100vh-96px)] flex items-center overflow-hidden"
    style={{ background: "#000"  ,maxHeight:'500px'}}
  >

    {/* Purple Grid Background */}
    <div
      className="absolute inset-0 opacity-[0.04]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(142,45,226,0.8) 1px,transparent 1px),linear-gradient(90deg,rgba(142,45,226,0.8) 1px,transparent 1px)",
        backgroundSize: "60px 60px",
      }}
    />

    {/* Slides Wrapper */}
    <div className="relative w-full">
      {heroSlides.map((slide, i) => {
        const isActive = i === current;

        return (
          <div
            key={i}
            className="min-h-screen flex items-center transition-opacity duration-500 ease-in-out"
            style={{
              position: isActive ? "relative" : "absolute",
              inset: 0,
              opacity: isActive ? 1 : 0,
              pointerEvents: isActive ? "auto" : "none",
              backgroundImage: `url(${slide.background.src})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/60" />

            {/* Content */}
<div className="relative z-10 container-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
            <div>
                <span
                  className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-6"
                  style={{
                    border: "1px solid rgba(142,45,226,0.4)",
                    color: "#8E2DE2", fontSize: "12px",
                  letterSpacing: "0.2em", fontWeight: 700,
                  }}
                >
                  {slide.badge}
                </span>

                <h1
                  className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] mb-6 text-white"
                  style={{ fontFamily: "'Lora', serif", fontWeight: 700,
                  color: "#ffffff",
                  marginBottom: "10px",
                  lineHeight: 1.2 }}
                >
                  {slide.heading}
                </h1>

                <p
                  className="text-base sm:text-lg mb-8 leading-relaxed max-w-lg"
                  style={{ color: "rgba(255,255,255,0.7)" ,   marginBottom: "18px",
                  lineHeight: 1.6,}}
                >
                  {slide.body}
                </p>

           <Link
  href={slide.cta.href}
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
  {slide.cta.label}
  <IconArrow />
</Link>
              </div>

              {/* RIGHT VISUAL */}
              <div className="hidden md:flex justify-center">
                {slide.visual}
              </div>

            </div>
          </div>
        );
      })}
    </div>

    {/* LEFT ARROW */}
    <button
      onClick={prev}
      aria-label="Previous"
      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border flex items-center justify-center transition-colors"
      style={{
        borderColor: "rgba(255,255,255,0.2)",
        color: "rgba(255,255,255,0.5)",
      }}
    >
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path
          d="M11 3L5 9l6 6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>

    {/* RIGHT ARROW */}
    <button
      onClick={next}
      aria-label="Next"
      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border flex items-center justify-center transition-colors"
      style={{
        borderColor: "rgba(255,255,255,0.2)",
        color: "rgba(255,255,255,0.5)",
      }}
    >
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path
          d="M7 3l6 6-6 6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>

    {/* DOT INDICATORS */}
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
      {heroSlides.map((_, i) => (
        <button
          key={i}
          onClick={() => setCurrent(i)}
          aria-label={`Slide ${i + 1}`}
          className="rounded-full transition-all duration-300"
          style={{
            width: i === current ? "24px" : "8px",
            height: "8px",
            background:
              i === current
                ? "#8E2DE2"
                : "rgba(255,255,255,0.25)",
          }}
        />
      ))}
    </div>

  </section>
);
}
/* ─── Page ───────────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      {/* ── HERO CAROUSEL ── */}
<div style={{ padding: 0, margin: 0 }}>
      <HeroCarousel />

      {/* ── INDUSTRIES ── alternating dark-grey */}
      <section className="bg-white">
        <div className="container-lg">
          <div className="mb-10 ">
            <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: 'var(--purple)', fontFamily: "'Montserrat',sans-serif" ,paddingTop:'20px' }}>
              Industries We Serve
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-black" style={{ fontFamily: "'Lora', serif" ,paddingTop:'20px'}}>
              Built for Every Sector
            </h2>
          </div>
       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" style={{padding:'20px'}}>
  {industries.map((ind, index) => (
    <div
      key={ind.title}
      className={`industry-card ${
        index % 3 === 0
          ? "border-white"
          : index % 3 === 1
          ? "border-purple"
          : "border-orange"
      }`}
    >
      {/* Icon + Title Inline */}
      <div className="flex items-center gap-3 mb-3">
        <div className="text-purple-600 text-xl">
          {ind.icon}
        </div>

        <h3
          className="text-base font-bold text-black"
          style={{ fontFamily: "'Lora', serif" }}
        >
          {ind.title}
        </h3>
      </div>

      {/* Description */}
      <p className="text-sm leading-relaxed text-black">
        {ind.desc}
      </p>
    </div>
  ))}

</div>
          <div className="mt-8" style={{padding:'10px 0 20px 0'}}>
            <Link href="/industries" 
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
              View all industries <IconArrow />
            </Link>
          </div>
        </div>
      </section>
   

      {/* ── TECH STACK VISUAL ── black bg */}
      <section className="section-padding" style={{ background: '#000', borderTop: '1px solid rgba(142,45,226,0.08)', borderBottom: '1px solid rgba(142,45,226,0.08)' ,padding:'20px'}}>
        <div className="container-lg">
          <div className="text-center mb-10">
            <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: 'var(--purple)',padding:'0px 0 20px 0 ', fontFamily: "'Montserrat',sans-serif" }}>
              Technology Expertise
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white" style={{ fontFamily: "'Lora', serif" ,padding:'0 0 10px 0'}}>
              Our Engineering Stack
            </h2>
            <p  style={{ color: 'var(--text-muted)' ,padding:'10px'}}>
              We work with best-in-class tooling across every layer — from infra to UI.
            </p>
          </div>
         <div className="tech-logo-grid justify-center">
  {techStacks.map((t) => (
    <span
      key={t.label}
      className="tech-logo-pill group cursor-pointer"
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
        style={{ backgroundColor: t.color }}
      />

      <span className="transition-colors duration-300 group-hover:text-orange-500">
        {t.label}
      </span>
    </span>
  ))}
</div>
        </div>
      </section>

      {/* ── SERVICES PREVIEW ── light section */}
      <section className="bg-white" style={{padding:'20px'}}>
        <div className="container-lg">
          <div className="text-center mb-12">
            <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: 'var(--purple)', fontFamily: "'Montserrat',sans-serif" ,padding:'10px 0 0px 0 '}}>
              What We Do
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: "'Lora', serif", color: 'var(--text-dark)' ,padding:'10px 0 10px 0'}}>
              Our Core Expertise
            </h2>
          </div>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6" style={{padding:'20px'}}>
  {services.map((s, index) => (
    <div
      key={s.title}
      className={`service-card p-7 flex flex-col rounded-2xl transition-all duration-300 cursor-pointer
        ${
          index % 3 === 0
            ? "border-white"
            : index % 3 === 1
            ? "border-purple"
            : "border-orange"
        }
        hover:-translate-y-2 hover:shadow-xl
      `}
    >
      {/* Icon */}
      <div className="flex items-center gap-4 mb-4">
  
  {/* Icon Box */}
  <div
    className="p-3 rounded-xl inline-flex"
    style={{ background: "rgba(142,45,226,0.08)" }}
  >
    {s.icon}
  </div>

  {/* Title */}
  <h3
    className="text-base font-bold"
    style={{ fontFamily: "'Lora', serif", color: "var(--text-dark)" }}
  >
    {s.title}
  </h3>

</div>

      {/* Description */}
      <p
        className="text-sm leading-relaxed flex-1 mb-5"
        style={{ color: "var(--text-muted-dark)" }}
      >
        {s.desc}
      </p>

      {/* Link */}
      <Link
        href={s.href}
        className="inline-flex items-center gap-2 text-sm font-semibold transition-colors duration-300 hover:text-orange-500"
        style={{ color: "var(--purple)" }}
      >
        Learn more <IconArrow className="w-4 h-4" />
      </Link>
    </div>
  ))}
</div>
          <div className="text-center mt-10" style={{padding:'10px 0 10px 0'}}>
            <Link href="/services" 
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
              View All Services <IconArrow />
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY ANNAITECH ── alternating dark */}
      {/* <section className="bg-white" style={{padding:'20px'}}>
        <div className="container-lg">
          <div className="text-center mb-12">
            <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: 'var(--purple)', fontFamily: "'Montserrat',sans-serif" }}>
              Our Differentiation
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white" style={{ fontFamily: "'Lora', serif" }}>
              Why AnnaiTech
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyItems.map((item) => (
              <div key={item.title} className="text-center">
                <div className="flex items-center justify-center mb-5 mx-auto w-16 h-16 rounded-2xl" style={{ background: 'rgba(142,45,226,0.1)', border: '1px solid rgba(142,45,226,0.2)' }}>
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-3" style={{ fontFamily: "'Lora', serif" }}>
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section> */}
      <section
  className="relative bg-white bg-cover bg-center bg-no-repeat"
  style={{
    padding: "20px 0 20px 0",
    backgroundImage: `url(${back.src})`,
  }}
>
  {/* Overlay (important for readability) */}

  <div className="relative container-lg">
    <div className="text-center mb-12">
      <p
        className="text-xs font-bold tracking-widest uppercase mb-2"
        style={{ color: "var(--purple)", fontFamily: "'Montserrat',sans-serif" }}
      >
        Our Differentiation
      </p>

      <h2
        className="text-3xl sm:text-4xl font-bold text-black"
        style={{ fontFamily: "'Lora', serif" }}
      >
        Why AnnaiTech
      </h2>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {whyItems.map((item) => (
        <div key={item.title} className="text-center text-black">

           <div className="flex items-center gap-4 mb-4">
          <div
            className="flex items-center justify-center mb-5 mx-auto w-16 h-16 rounded-2xl"
            style={{
              background: "rgba(142,45,226,0.2)",
              border: "1px solid rgba(255,255,255,0.2)",
            }}
          >
            {item.icon}
          </div>

          <h3
            className="text-lg font-bold mb-3"
            style={{ fontFamily: "'Lora', serif" }}
          >
            {item.title}
          </h3>
</div>
         <p className="text-sm leading-relaxed flex-1 mb-5 text-left">
  {item.desc}
</p>
          
        </div>
      ))}
    </div>
  </div>
</section>

      {/* ── STATS ── pure black */}
      <section   className="relative bg-white bg-cover bg-center bg-no-repeat"
  style={{
    padding: "20px 0 20px 0",
    backgroundImage: `url(${back.src})`}}>
        <div className="container-lg">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 text-center">
            {[
              { stat: '100%', label: 'Automated Coverage Capability', caption: 'Across all critical user paths' },
              { stat: '1M+', label: 'Concurrent Users Scalable', caption: 'Architected for global scale' },
              { stat: 'Zero', label: 'Downtime Architecture', caption: 'Blue/green + automated rollback' },
            ].map(({ stat, label, caption }) => (
              <div key={label}>
                <p className="stat-number">{stat}</p>
                <p className="text-base font-bold mt-2 text-black" style={{ fontFamily: "'Lora', serif" }}>{label}</p>
<p className="text-xs mt-1" style={{ color: 'var(--text-dark)' }}>
  {caption}
</p>              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRE-FOOTER CTA ── */}
      <section className="relative bg-white bg-cover bg-center bg-no-repeat"
  style={{
    padding: "20px 0 20px 0",
    backgroundImage: `url(${footer.src})`,
  }}
>
        <div className="container-lg flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black max-w-2xl leading-tight mb-3"
              style={{ fontFamily: "'Lora', serif" }}
            >
              Contact us to build your digital transformation strategy
            </h2>
            <p className="text-sm-bold" style={{ color: 'var(--text-dark)' }}>
              Free 30-min engineering consult. No commitment required.
            </p>
          </div>
          <div className="shrink-0">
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
              GET IN TOUCH
              <IconArrow />
            </Link>
          </div>
        </div>
      </section>
      </div>
    </>
  );
}
