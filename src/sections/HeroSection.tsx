import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowRight, Terminal } from 'lucide-react';

interface Props { className?: string }

export default function HeroSection({ className }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from(el.querySelector('.hero-badge'), { y: 20, opacity: 0, duration: 0.6, delay: 0.2 })
      .from(el.querySelector('.hero-title'), { y: 30, opacity: 0, duration: 0.7 }, '-=0.3')
      .from(el.querySelector('.hero-sub'), { y: 20, opacity: 0, duration: 0.6 }, '-=0.4')
      .from(el.querySelector('.hero-cta'), { y: 20, opacity: 0, duration: 0.5 }, '-=0.3')
      .from(el.querySelector('.hero-code'), { y: 30, opacity: 0, duration: 0.7 }, '-=0.4');
  }, []);

  return (
    <section ref={ref} className={`relative min-h-screen flex items-center justify-center overflow-hidden ${className}`}>
      {/* Background effects */}
      <div className="absolute inset-0 spw-grid-bg opacity-40" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-spw-glow-radial opacity-60" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-20">
        {/* Badge */}
        <div className="hero-badge inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-spw-border bg-spw-bg-card/60 backdrop-blur mb-8">
          <span className="w-2 h-2 rounded-full bg-spw-green animate-pulse" />
          <span className="text-xs font-mono text-spw-text-secondary">Now open for early access</span>
        </div>

        {/* Title */}
        <h1 className="hero-title font-display font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] mb-6">
          Give your agents{' '}
          <span className="spw-gradient-text">supapowai</span>
        </h1>

        {/* Subtitle */}
        <p className="hero-sub max-w-2xl mx-auto text-lg md:text-xl text-spw-text-secondary mb-10 leading-relaxed">
          One SDK. One identity. Thirteen superpowers. Connect any AI agent to email, voice, payments, browsing, memory, and more — in under 90 seconds.
        </p>

        {/* CTA */}
        <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a href="#cta" className="group flex items-center gap-2 px-8 py-3.5 rounded-xl bg-spw-coral text-white font-semibold text-lg hover:bg-spw-coral-light transition-all spw-glow">
            Start Building
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#sdk" className="flex items-center gap-2 px-8 py-3.5 rounded-xl border border-spw-border text-spw-text-primary hover:border-spw-border-hover hover:bg-spw-bg-card transition-all">
            <Terminal className="w-5 h-5" />
            See the CLI
          </a>
        </div>

        {/* Code preview */}
        <div className="hero-code max-w-xl mx-auto rounded-xl border border-spw-border bg-spw-bg-card/80 backdrop-blur overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-2.5 border-b border-spw-border">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-spw-coral/70" />
              <span className="w-3 h-3 rounded-full bg-spw-warn/70" />
              <span className="w-3 h-3 rounded-full bg-spw-green/70" />
            </div>
            <span className="text-xs font-mono text-spw-text-muted ml-2">terminal</span>
          </div>
          <div className="p-5 font-mono text-sm text-left space-y-2">
            <div><span className="text-spw-green">$</span> <span className="text-spw-text-secondary">npx supapowai init</span></div>
            <div className="text-spw-coral">&#9889; SUPAPOWAI initialized</div>
            <div className="mt-2"><span className="text-spw-green">$</span> <span className="text-spw-text-secondary">spw connect email search memory</span></div>
            <div className="text-spw-coral">&#9889; Email superpower connected</div>
            <div className="text-spw-coral">&#9889; Search superpower connected</div>
            <div className="text-spw-coral">&#9889; Memory superpower connected</div>
            <div className="mt-2"><span className="text-spw-green">$</span> <span className="text-spw-text-secondary">spw serve</span></div>
            <div className="text-spw-purple">&#9656; Serving 3 superpowers on localhost:3847</div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-spw-bg-primary to-transparent" />
    </section>
  );
}
