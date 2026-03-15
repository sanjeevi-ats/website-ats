import Link from 'next/link';
import ats from "../Assests/atssslogo-1.png"
// Image import removed — using inline SVG logo
import whatsapp from "../Assests/whatspplogo.jpg"
import twitter from "../Assests/twitterlogo.png"
import github from "../Assests/Githublogo.png"
import Image from "next/image";
import Email from '../Assests/Emaillogo.jpg'
import linkeidn from '../Assests/linkedin.jpg'

const footerLinks = {
    Company: [
        { label: 'About Us', href: '/company' },
        { label: 'Leadership', href: '/company#leadership' },
        { label: 'Contact', href: '/contact' },
    ],
    Services: [
        { label: 'Full-Stack Engineering', href: '/services#fullstack' },
        { label: 'Quality Intelligence', href: '/services#quality' },
        { label: 'Cloud & DevOps', href: '/services#cloud' },
    ],
    Industries: [
        { label: 'FinTech', href: '/industries#fintech' },
        { label: 'SaaS', href: '/industries#saas' },
        { label: 'Enterprise', href: '/industries#enterprise' },
    ],
};

export default function Footer() {
    return (
        <footer style={{ background: '#000000', borderTop: '1px solid rgba(142,45,226,0.15)' ,padding:'50px'}}>
            {/* Main Footer Grid */}
            <div className="container-lg py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
                {/* Brand column */}
                <div className="lg:col-span-2">
                <Link href="/" className="flex items-center gap-2.5 mb-5">

  {/* SVG background box */}
  {/* <svg width="36" height="36" viewBox="0 0 42 42" fill="none">
    <rect width="42" height="42" rx="8" fill="rgba(124,58,237,0.12)" />
  </svg> */}

  {/* Logo + Text */}
  <div className="flex items-center gap-2">
<Image 
  src={ats} 
  alt="ATS Logo" 
  width={0}
  height={0}
  className="w-15 h-10 bg-white"
/>
    <span
      className="font-extrabold text-xl tracking-widest"
      style={{
        fontFamily: "'Montserrat', Arial, sans-serif",
        background: "linear-gradient(90deg,#ff7a18,#ffd700)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
    >
      ATS
    </span>
  </div>

</Link>
<br/>
                    <p className="text-sm leading-relaxed mb-6 max-w-xs" style={{ color: 'var(--text-muted)' }}>
                        Engineering-first software firm delivering Quality Intelligence
                        systems, cloud-native products, and world-class engineering at scale.
                    </p>
                    <br/>
             <div className="flex gap-3">
  {[
    { label: "WhatsApp", href: "https://wa.me/7200965475", img: whatsapp },
    { label: "Twitter", href: "#", img: twitter },
    { label: "GitHub", href: "#", img: github },   
     { label: "LinkedIn", href: "https://www.linkedin.com/company/annai-tech-solution-pvt-ltd/?viewAsMember=true", img: linkeidn },

  ].map((s) => (
    <a
      key={s.label}
      href={s.href}
      className="flex items-center gap-2 px-3 py-2 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition"
      style={{ border: "1px solid rgba(255,255,255,0.1)" }}
    >
      <Image src={s.img} alt={s.label} width={22} height={22} />
      <span className="text-sm font-medium">{s.label}</span>
    </a>
  ))}
</div>
<br/>
                </div>
                

                {/* Link columns */}
                {Object.entries(footerLinks).map(([section, links]) => (
                    <div key={section}>
                        <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: 'var(--purple)' }}>
                            {section}
                        </p>
                        <ul className="space-y-2.5">
                            {links.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm transition-colors hover:text-white"
                                        style={{ color: 'var(--text-muted)' }}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            {/* Bottom bar */}
            <div
                className="container-lg py-5 flex flex-col sm:flex-row items-center justify-between gap-3"
                style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
            >
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    &copy; {new Date().getFullYear()} ATS (AnnaiTech Solutions). All rights reserved.
                </p>
                <div className="flex items-center gap-6">
               <a
  href="mailto:contact@annaitechsolutions.in?subject=Website%20Development%20Inquiry&body=Hello%20AnnaiTech%20Solutions,%20I%20am%20interested%20in%20your%20services."
  className="flex items-center gap-2 text-xs hover:text-white transition-colors"
  style={{ color: "var(--text-muted)" }}
>
  <Image src={Email} alt="Email" width={22} height={22} />
  <span>contact@annaitechsolutions.in</span>
</a>
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        Powered by OmniTest Nexus
                    </span>
                </div>
            </div>
        </footer>
    );
}
