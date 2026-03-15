'use client';

import { useState } from 'react';
import footer from '../../components/Assests/top-shape.png'

const projectTypes = [
    'Full-Stack Product Engineering',
    'Quality Intelligence / Testing Audit',
    'Cloud Infrastructure & DevOps',
    'Technical Architecture Review',
    'Long-Term Engineering Partnership',
    'Other',
];

// inputStyle kept for select element fallback
const selectStyle: React.CSSProperties = {
    background: '#1A1A1A',
    border: '1.5px solid rgba(142,45,226,0.2)',
    color: '#fff',
};

export default function ContactPage() {
    const [form, setForm] = useState({
        name: '', company: '', email: '', projectType: '', message: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const mailto = `mailto:contact@annaitechsolutions.in?subject=Project Inquiry from ${encodeURIComponent(form.name)}&body=${encodeURIComponent(
            `Name: ${form.name}\nCompany: ${form.company}\nEmail: ${form.email}\nProject Type: ${form.projectType}\n\n${form.message}`
        )}`;
        window.location.href = mailto;
        setSubmitted(true);
    };

    return (
        <>
            {/* Hero */}
            <div>
                            <section   className="relative bg-white bg-cover bg-center bg-no-repeat"
  style={{
    padding: "20px 0 20px 0",
    backgroundImage: `url(${footer.src})`,
  }}>
                <div className="container-lg">
                    <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: 'var(--purple)' }}>
                        Get In Touch
                    </p>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-5 text-black" style={{ fontFamily: "'Lora', serif" }}>
                        Let&apos;s Build<br />
                        <span style={{ color: 'var(--purple)' }}>Something Great.</span>
                    </h1>
                    <p  style={{ color: 'black', paddingTop:'10px' }}>
                        No sales-pitch. No commitment. Just an honest engineering conversation
                        about your project.
                    </p>
                </div>
            </section>

            {/* Content */}
            <section className="relative bg-white bg-cover bg-center bg-no-repeat"
  style={{
    padding: "20px 0 20px 0",
    backgroundImage: `url(${footer.src})`,
  }}>
                <div className="container-lg">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                        {/* Left — Details */}
                        <div className="space-y-5">
                            {/* Book a call */}
                            <div className="dark-card p-8" style={{padding:'20px'}}>
                               <div className="flex items-center gap-4">
  {/* Icon */}
  <div
    className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-xs"
    style={{ background: 'var(--purple)' }}
  >
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <rect x="2" y="3" width="14" height="12" rx="2" stroke="white" strokeWidth="1.5" />
      <path d="M6 1v4M12 1v4M2 7h14" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  </div>

  {/* Title */}
  <h2
    className="text-xl font-bold text-white"
    style={{ fontFamily: "'Lora', serif" }}
  >
    Book a Free Strategy Call
  </h2>
</div>
<br/>
                                <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--text-muted)' }}>
                                    30 minutes. No preparation needed. We&apos;ll ask about your goals,
                                    current stack, and biggest engineering challenges — and give you
                                    honest, actionable feedback on the spot.
                                </p>
                                <br></br>
                                <a
                                    href="https://calendly.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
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
                                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                        <rect x="2" y="3" width="14" height="12" rx="2" stroke="white" strokeWidth="1.5" />
                                        <path d="M6 1v4M12 1v4M2 7h14" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                                    </svg>
                                    Schedule on Calendly
                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                </a>
                            </div>
<br/>
                            {/* Contact details */}
                            <div className="dark-card p-8 space-y-5" style={{padding:'20px'}}>
                                <h3 className="text-lg font-bold text-white" style={{ fontFamily: "'Lora', serif" }}>Direct Contact</h3>
                                {[
                                    { label: 'Email', value: 'contact@annaitechsolutions.in', href: 'mailto:contact@annaitechsolutions.in' },
                                    { label: 'LinkedIn', value: 'AnnaiTech Solutions', href: 'https://www.linkedin.com/company/annai-tech-solution-pvt-ltd/?viewAsMember=true' },
                                    { label: 'Timezone', value: 'Global — IST / EST / PST', href: null },
                                ].map((item) => (
                                    <div key={item.label} className="flex items-start gap-4">
                                        <div
                                            className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
                                            style={{ background: 'rgba(142,45,226,0.15)', color: 'var(--purple)' }}
                                        >
                                            {item.label.slice(0, 2)}
                                        </div>
                                        <div>
                                            <p className="text-xs uppercase tracking-widest text-white/30 mb-0.5">{item.label}</p>
                                            {item.href ? (
                                                <a href={item.href} className="text-sm text-white hover:text-purple-400 transition-colors">
                                                    {item.value}
                                                </a>
                                            ) : (
                                                <p className="text-sm text-white/70">{item.value}</p>
                                            )}
                                        </div>
                                    </div>
                                ))}
<br/>
                                <div
                                className="dark-card px-5 py-4 flex items-center gap-3"
                                style={{ borderColor: 'rgba(142,45,226,0.3)' }}
                            >
                                <div className="w-2 h-2 rounded-full bg-green-400 shrink-0 animate-pulse" />
                                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                                    <span className="text-white font-semibold">Response within 24 hours.</span>{' '}
                                    We read every inquiry personally.
                                </p>
                            </div>
                            </div>

                            {/* Response time */}
                            
                        </div>

                        {/* Right — Form */}
                        <div className="dark-card p-6 sm:p-8" style={{padding:'20px'}}>
                            {submitted ? (
                                <div className="text-center py-12">
                                    <div
                                        className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
                                        style={{ background: 'var(--purple)' }}
                                    >
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                            <path d="M5 12l5 5L20 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Lora', serif" }}>Message Sent!</h2>
                                    <p style={{ color: 'var(--text-muted)' }}>
                                        Your mail client should have opened. We&apos;ll respond within 24 hours.
                                    </p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <h2 className="text-xl font-bold text-white mb-5" style={{ fontFamily: "'Lora', serif" }}>
                                        Project Inquiry
                                    </h2>
<br/>
                                    {/* Name + Company */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {[
                                            { name: 'name', label: 'Your Name', placeholder: 'John Smith' },
                                            { name: 'company', label: 'Company', placeholder: 'Acme Corp' },
                                        ].map((field) => (
                                            <div key={field.name}>
                                                <label className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">
                                                    {field.label}
                                                </label>
                                                <input
                                                    name={field.name}
                                                    type="text"
                                                    placeholder={field.placeholder}
                                                    value={form[field.name as keyof typeof form]}
                                                    onChange={handleChange}
                                                    required
                                                    className="form-input w-full px-4 py-3 text-sm"
                                                    style={{height:'50px'}}
                                                />
                                            </div>
                                        ))}
                                    </div>
<br/>
                                    {/* Email */}
                                    <div>
                                        <label className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">
                                            Work Email
                                        </label>
                                        <input
                                            name="email"
                                            type="email"
                                            placeholder="you@company.com"
                                            value={form.email}
                                            onChange={handleChange}
                                            required
                                            className="form-input w-full px-4 py-3 text-sm"
                                            style={{height:'50px'}}
                                        />
                                    </div>
<br/>
                                    {/* Project Type */}
                                    <div>
                                        <label className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">
                                            Project Type
                                        </label>
                                        <select
                                            name="projectType"
                                            value={form.projectType}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                                            style={{height:'50px', background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'white'}}
                                        >
                                            <option value="" disabled>Select a service…</option>
                                            {projectTypes.map((t) => (
                                                <option key={t} value={t} style={{height:'50px'}}>{t}</option>
                                            ))}
                                        </select>
                                    </div>
<br/>
                                    {/* Message */}
                                    <div>
                                        <label className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">
                                            Tell Us About Your Project
                                        </label>
                                        <textarea
                                            name="message"
                                            rows={5}
                                            placeholder="Describe your project, current stack, biggest challenges, and timeline…"
                                            value={form.message}
                                            onChange={handleChange}
                                            required
                                            className="form-input w-full px-4 py-3 text-sm resize-none"
                                        />
                                    </div>

                                   <button
  type="submit"
  className="
    w-full        /* Full width */
    !p-[15px]
    inline-flex
    items-center
    justify-center   /* Center content horizontally */
    gap-[8px]
    text-[13px]
    font-semibold
    text-white
    rounded-[4px]
    bg-[#8E2DE2]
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
  Send Inquiry
</button>

                                    <p className="text-xs text-center text-white/25">
                                        We read every message personally. No auto-responders.
                                    </p>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>
            </div>
        </>
    );
}
