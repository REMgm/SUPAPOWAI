import { useState, useEffect } from 'react';
import { Zap, Menu, X } from 'lucide-react';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Powers', href: '#powers' },
    { label: 'How It Works', href: '#sdk' },
    { label: 'Governance', href: '#governance' },
    { label: 'Ecosystem', href: '#ecosystem' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${scrolled ? 'bg-spw-bg-primary/90 backdrop-blur-xl border-b border-spw-border' : ''}`}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-spw-coral flex items-center justify-center spw-glow">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl text-spw-text-primary">
            SUPA<span className="text-spw-coral">POW</span>AI
          </span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-sm text-spw-text-secondary hover:text-spw-text-primary transition-colors">
              {l.label}
            </a>
          ))}
          <a href="#cta" className="px-5 py-2 rounded-lg bg-spw-coral text-white text-sm font-semibold hover:bg-spw-coral-light transition-colors spw-glow">
            Get Started
          </a>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-spw-text-primary" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-spw-bg-primary/95 backdrop-blur-xl border-b border-spw-border px-6 pb-6">
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)}
              className="block py-3 text-spw-text-secondary hover:text-spw-text-primary transition-colors">
              {l.label}
            </a>
          ))}
          <a href="#cta" onClick={() => setMobileOpen(false)}
            className="mt-3 block text-center px-5 py-3 rounded-lg bg-spw-coral text-white font-semibold">
            Get Started
          </a>
        </div>
      )}
    </nav>
  );
}
