import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/outfit';
import './styles.css';

const brands = [
  { name: 'InviteStory', category: 'For the moments worth celebrating', description: 'Personal, interactive wedding invitations that bring your story to life. Made with care. Shared with a link.', url: 'https://invitestory.in/', logo: '/invitestory.webp', className: 'invite', artwork: 'brand-invitestory', link: 'Discover InviteStory' },
  { name: 'WonderKind', category: 'For the questions that matter', description: 'A thoughtful starting point for parents finding the words for their children’s big little questions.', url: 'https://wonderkind.amnasahamed.com/', logo: '/wonderkind.webp', className: 'wonder', artwork: 'brand-wonderkind', link: 'Meet WonderKind' },
  { name: 'CloseList', category: 'For bringing your people together', description: 'A calmer way to organize your guest list, send personal invitations, and keep track of who you’ve reached.', url: 'https://www.amnasahamed.com/closelist', logo: '/closelist.webp', className: 'close', artwork: 'brand-closelist', link: 'Explore CloseList' },
  { name: 'WebTally', category: 'For the celebration you’re bringing to life', description: 'A wedding-planning space that brings your celebration together in one place, starting with your wedding date.', url: 'https://wedtally.com/', className: 'tally', artwork: 'brand-wedtally', link: 'Discover WebTally' },
  { name: 'Vowvel', category: 'For an invitation that feels like you', description: 'Personalize your own digital wedding invitation, share it on WhatsApp, and collect RSVPs. Free to design; pay when you publish.', url: 'https://vowvel.com/', logo: '/vowvel-wordmark.webp', className: 'vowvel', artwork: 'brand-vowvel', link: 'Discover Vowvel' },
];

function Artwork({ name, alt = '', className = '', eager = false, square = false }) {
  return <picture className={className}>
    <source type="image/webp" srcSet={`/generated/${name}-small.webp 560w, /generated/${name}.webp 1100w`} sizes="(max-width: 767px) 100vw, 50vw" />
    <img src={`/generated/${name}.png`} alt={alt} width={square ? 1254 : 1536} height={square ? 1254 : 1024} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" />
  </picture>;
}

function BrandCard({ brand }) {
  return <a className={`brand-card ${brand.className}`} href={brand.url} target="_blank" rel="noopener noreferrer" aria-label={`${brand.link} (opens in a new tab)`}>
    <div className="brand-art" aria-hidden="true"><Artwork name={brand.artwork} /></div>
    <div className="brand-copy"><span className="brand-category">{brand.category}</span><div className="brand-name">{brand.logo && <img src={brand.logo} alt="" loading="lazy" />}<h3>{brand.name}</h3></div><p>{brand.description}</p><span className="brand-link">{brand.link}<span aria-hidden="true">↗</span></span></div>
  </a>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  useEffect(() => {
    const onKey = (event) => { if (event.key === 'Escape') { setMenuOpen(false); menuRef.current?.focus(); } };
    document.addEventListener('keydown', onKey);
    const observer = new IntersectionObserver((entries) => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => { document.removeEventListener('keydown', onKey); observer.disconnect(); };
  }, []);
  const closeMenu = () => setMenuOpen(false);
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header wrap">
      <a href="#home" className="logo-link" aria-label="More Good Things home" onClick={closeMenu}><img src="/wordmark.svg" alt="More Good Things" /></a>
      <button className="menu-toggle" ref={menuRef} onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="main-nav">{menuOpen ? 'Close' : 'Menu'}<span aria-hidden="true">{menuOpen ? '−' : '+'}</span></button>
      <nav id="main-nav" className={menuOpen ? 'open' : ''} aria-label="Main navigation"><a href="#about" onClick={closeMenu}>Our story</a><a href="#brands" onClick={closeMenu}>Our brands</a><a className="nav-contact" href="#contact" onClick={closeMenu}>Say hello <span aria-hidden="true">↗</span></a></nav>
    </header>
    <main id="main">
      <section className="hero wrap" id="home">
        <div className="hero-copy"><span className="eyebrow">A home for thoughtful ideas</span><h1>Good things,<br />made for<br /><span className="orange-text">real life.</span></h1><p>We build thoughtful digital products for life’s little questions, big celebrations, and everything in between.</p><a className="button" href="#brands">Explore our brands <span aria-hidden="true">↘</span></a></div>
        <div className="hero-art"><Artwork name="hero-good-things" alt="A handmade blue arch, invitation, book and speech bubble connected by an apricot ribbon" className="hero-scene" eager square /><img className="company-seal" src="/more-good-things-llp-seal-refined.svg" alt="More Good Things LLP company seal" /></div>
      </section>
      <section className="intro-strip" aria-label="Our purpose"><div className="wrap"><p>Different ideas. <span>The same good intention.</span></p><span className="strip-smile" aria-hidden="true">⌣</span></div></section>
      <section className="brands-section wrap" id="brands">
        <div className="section-heading reveal"><h2>A growing family<br />of good things.</h2><p>Each brand has its own purpose. All of them start with the same question: how can we make this a little better?</p></div>
        <div className="brand-grid reveal">{brands.map(brand => <BrandCard key={brand.name} brand={brand} />)}</div>
      </section>
      <section className="about-section" id="about"><div className="wrap about-grid reveal"><div className="about-title"><span className="eyebrow">The thought behind the things</span><h2>Small details.<br />Meaningful<br />difference.</h2><Artwork name="story-made-with-care" alt="Small handmade houses connected by a winding path and bridge" className="story-scene" /></div><div className="about-copy"><p className="about-lead">Good things start with paying attention.</p><p>To the moment a couple shares their wedding invitation. To a parent searching for the right words. To the names on a guest list that mean so much more than names.</p><p>More Good Things LLP is the company behind InviteStory, WonderKind, CloseList, WebTally, and Vowvel. We bring these ideas together with a simple ambition: make everyday experiences feel more thoughtful, useful, and human.</p><div className="principles"><div><h3>Useful by nature.</h3><p>Start with a real need. Make the next step easier.</p></div><div><h3>Made with care.</h3><p>The words, the details, and the way it feels all matter.</p></div><div><h3>People at the center.</h3><p>Build around the people who will use it.</p></div></div></div></div></section>
      <section className="contact-section wrap reveal" id="contact"><div className="contact-copy"><span className="eyebrow">There’s always room for another good idea</span><h2>Good things start<br />with a conversation.</h2><div className="contact-bottom"><p>Have an idea, a question, or something<br className="desktop-break" /> you think we should build together?</p><a href="mailto:support@amnasahamed.com?subject=Hello%20More%20Good%20Things" className="button">Let’s talk <span aria-hidden="true">↗</span></a></div></div><Artwork name="contact-conversation" alt="Blue and apricot paper speech bubbles beside an envelope and a leafy sprout" className="contact-scene" square /></section>
    </main>
    <footer className="site-footer"><div className="wrap"><a className="footer-logo" href="#home" aria-label="Back to top"><img src="/wordmark.svg" alt="More Good Things" /></a><span>© {new Date().getFullYear()} More Good Things LLP</span><a href="#brands">Made with good intentions. <span aria-hidden="true">↗</span></a></div></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
