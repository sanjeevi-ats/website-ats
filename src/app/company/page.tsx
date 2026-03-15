import type { Metadata } from 'next';
import Link from 'next/link';
import footer from '../../components/Assests/top-shape.png'
export const metadata: Metadata = {
    title: 'Company — Our Story & Leadership',
    description:
        'Meet the engineering-first founders of AnnaiTech Solutions: AJ (CEO), Ray (Co-Founder), and Kishore (CMO). Learn our story and mission.',
};

const leadership = [
    {
        name: 'AJ',
        role: 'Founder & CEO',
        tagline: 'Strategic Architect & Visionary',
        bio: "AJ founded AnnaiTech Solutions with a singular conviction: that the industry needed an engineering firm that led with depth, not deliverables. As strategic architect, AJ oversees the integration of business goals with high-level technical roadmaps — ensuring every client engagement is aligned with long-term product sustainability, not just short-term velocity.",
        skills: ['System Architecture', 'Product Strategy', 'Technical Roadmapping', 'Client Leadership'],
        initial: 'AJ',
    },
    {
        name: 'Ray & Sanjeevi',
        role: 'Co-Founder & Systems Lead',
        tagline: 'Primary Developer & Engineering Standard-Setter',
        bio: "Ray is the engine behind AnnaiTech's unrivaled delivery quality. As systems lead and primary developer, Ray architects backend infrastructure, defines internal engineering standards, and personally drives the development of OmniTest Nexus. Every client delivery passes through Ray's hardened review process.",
        skills: ['Backend Engineering', 'Systems Design', 'Quality Engineering', 'Code Architecture'],
        initial: 'RS',
    },
    {
        name: 'Kishore',
        role: 'CMO & Head of Sales',
        tagline: 'Market Strategist & Relationship Lead',
        bio: "Kishore translates complex engineering capabilities into high-value business solutions for global clients. As CMO and Head of Sales, Kishore builds the bridges between what we build and the markets that need it most — turning technical excellence into measurable business outcomes for our partners.",
        skills: ['Market Strategy', 'Business Development', 'Client Relations', 'Go-to-Market'],
        initial: 'K',
    },
];

const values = [
    { title: 'Engineering First', desc: 'Every decision begins with the question: is this the right technical choice?' },
    { title: 'Precision Over Speed', desc: 'We would rather deliver 3 weeks late and perfect than 3 days early and brittle.' },
    { title: 'Radical Transparency', desc: 'Our clients see everything — architecture decisions, testing results, and honest timelines.' },
    { title: 'Systems Thinking', desc: 'Every component we build is designed with its downstream impact in mind.' },
];

export default function CompanyPage() {
    return (
        <>
            {/* Hero */}
            <section className="pt-100 pb-16 text-center" style={{ background: '#ffff' ,padding:'20px 0 0 0'}}>
                <div className="container-lg">
                    <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: 'var(--purple)' }}>
                        Who We Are
                    </p>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-5 text-black" style={{ fontFamily: "'Lora', serif" ,padding:'20px 0 10px 0'}}>
                        Engineering-First.<br />
                        <span style={{ color: 'var(--purple)'  }}>By Design.</span>
                    </h1>
                    <p  style={{ color: 'black' ,padding:'10px 0 20px 0'}}>
                        AnnaiTech Solutions was built by technical founders who saw a fundamental
                        gap in the market — and decided to fill it.
                    </p>
                </div>
            </section>

            {/* Our Story */}
            <section 
            
            
            className="relative bg-white bg-cover bg-center bg-no-repeat"
  style={{
    padding: "20px 0 20px 0",
    backgroundImage: `url(${footer.src})`,
  }}
>
                <div className="container-lg">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: 'var(--purple)' }}>
                                Our Story
                            </p>
                            <h2 className="text-3xl sm:text-4xl font-bold text-black mb-5" style={{ fontFamily: "'Lora', serif" }}>
                                Built by Engineers.<br />
                                For Engineers.
                            </h2>
                            <div className="space-y-4 text-sm leading-relaxed" style={{ color: 'black' }}>
                                <p>
                                    AnnaiTech Solutions was born from a shared frustration. After years of
                                    working across the industry, our founders observed the same pattern:
                                    companies choosing agencies based on price and promises, then receiving
                                    fragile, undertested code that collapsed at scale.
                                </p>
                                <br/>
                                <p>
                                    We founded AnnaiTech with a different ethos. Not just &ldquo;we write code&rdquo; —
                                    but &ldquo;we engineer systems.&rdquo; Every engagement begins with architecture
                                    review, every delivery includes rigorous automated coverage, and every
                                    client relationship is built on technical honesty.
                                </p>
                                <br/>
                                <p>
                                    The development of OmniTest Nexus — our Quality Intelligence engine —
                                    grew organically from this philosophy. We built the tool we wished
                                    existed, and now it makes every product we touch 3× more stable.
                                </p>
                            </div>
                        </div>
<div
  className="white-card p-8"
  style={{
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.5)",border:'1px solid black   ',borderRadius:'20px',padding:'20px', // black outer shadow
  }}
>                            <h3 className="text-lg font-bold text-black mb-6" style={{ fontFamily: "'Lora', serif" }}>The Gap We Saw</h3>
                            <div className="space-y-6">
                                <div>
                                    <p className="text-sm font-bold text-black mb-1">The Market Problem</p>
                                    <p className="text-sm leading-relaxed" style={{ color: 'black' }}>
                                        Agencies racing to the bottom on price, delivering undertested MVPs and disappearing.
                                    </p>
                                </div>
                                <div style={{ borderTop: '1px solid rgba(142,45,226,0.15)' }} className="pt-6">
                                    <p className="text-sm font-bold mb-1" style={{ color: 'var(--purple)' }}>Our Answer</p>
                                    <p className="text-sm leading-relaxed" style={{ color: 'black' }}>
                                        An engineering-first firm that treats quality as a non-negotiable engineering constraint, not an optional add-on.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Leadership */}
            <section
                id="leadership"
                className="section-padding"
                style={{ borderTop: '1px solid rgba(142,45,226,0.1)', background: '#fff' }}
            >
                <div className="container-lg">
                    <div className="text-center mb-12">
                        <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: 'var(--purple)' ,padding:'10px'}}>
                            Meet the Team
                        </p>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black" style={{ fontFamily: "'Lora', serif",padding:'10px' }}>
                            The Leadership Team
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {leadership.map((person) => (
                            <div key={person.name} className="dark-card p-6 flex flex-col" style={{padding:'20px'}}>
                                <div className="mb-5">
                                   <div className="flex items-center gap-4">
  {/* Initial */}
  <div
    className="w-14 h-14 rounded-xl flex items-center justify-center text-lg font-bold text-white"
    style={{ background: 'var(--purple)', fontFamily: "'Lora', serif" }}
  >
    {person.initial}
  </div>

  {/* Name */}
  <h3
    className="text-xl font-bold text-white"
    style={{ fontFamily: "'Lora', serif" }}
  >
    {person.name}
  </h3>
</div>
                                    <p className="text-sm font-semibold" style={{ color: 'var(--purple)' }}>{person.role}</p>
                                    <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{person.tagline}</p>
                                </div>
                                <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: 'var(--text-muted)' }}>
                                    {person.bio}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {person.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="text-xs font-medium px-2.5 py-1 rounded-full"
                                            style={{ border: '1px solid rgba(142,45,226,0.3)', color: 'var(--purple)' }}
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values */}
            <section
                className="section-padding"
                style={{ borderTop: '1px solid rgba(142,45,226,0.1)', background: '#fff' }}
            >
                <div className="container-lg">
                    <div className="text-center mb-12">
                        <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: 'var(--purple)' }}>
                            What Drives Us
                        </p>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black" style={{ fontFamily: "'Lora', serif" }}>
                            Mission & Values
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" style={{padding:'20px'}}>
                       {values.map((v, index) => (
  <div
    key={v.title}
    className={`dark-card valuesss-card flex items-center gap-4 p-5 rounded-xl border-2 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer ${
      index % 3 === 0
        ? "border-white"
        : index % 3 === 1
        ? "border-purple-600"
        : "border-orange-400"
    }`}
  >
    <div
      className="shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
      style={{
        background: "rgba(142,45,226,0.15)",
        border: "1px solid rgba(142,45,226,0.3)",
      }}
    >
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path
          d="M3 9l4 4 8-8"
          stroke="#8E2DE2"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>

    <div>
      <h3
        className="font-bold text-black mb-1"
        style={{ fontFamily: "'Lora', serif" }}
      >
        {v.title}
      </h3>
      <p
        className="text-sm leading-relaxed"
        style={{ color: "black" }}
      >
        {v.desc}
      </p>
    </div>
  </div>
))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding pt-0" style={{ background: '#ffff' }}>
                <div className="container-lg flex flex-col md:flex-row items-center justify-between gap-8">
                    <div>
                        <h2 className="text-2xl sm:text-4xl font-bold text-black mb-2" style={{ fontFamily: "'Lora', serif" }}>
                            Work With Our Team
                        </h2>
                        <p className="text-sm sm:text-base" style={{ color: 'black' }}>
                            Let&apos;s talk engineering. No fluff — just a direct conversation about your project.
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
  ">
                        Get in Touch
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M1 8h14M8 1l7 7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </Link>
                </div>
            </section>
        </>
    );
}
