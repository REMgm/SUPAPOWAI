import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GitBranch, Boxes, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Props { className?: string }

export default function EcosystemSection({ className }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.from(el.querySelectorAll('.eco-card'), {
      y: 30, opacity: 0, duration: 0.5, stagger: 0.12,
      scrollTrigger: { trigger: el, start: 'top 65%' },
    });
  }, []);

  return (
    <section id="ecosystem" ref={ref} className={`relative py-32 ${className}`}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-mono text-spw-neon border border-spw-neon/30 bg-spw-neon/5 mb-4">
            ECOSYSTEM
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-4">
            Two-sided.{' '}
            <span className="spw-gradient-text">Compounding.</span>
          </h2>
          <p className="text-spw-text-secondary max-w-2xl mx-auto text-lg">
            More primitives = more frameworks adopt. More frameworks = more primitives connect. Network effects that make everyone stronger.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="eco-card p-6 rounded-xl border border-spw-border bg-spw-bg-card/60 backdrop-blur card-hover">
            <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 bg-spw-coral/10 border border-spw-coral/30">
              <Boxes className="w-6 h-6 text-spw-coral" />
            </div>
            <h3 className="font-display font-semibold text-lg text-spw-text-primary mb-2">Adapter SDK</h3>
            <p className="text-sm text-spw-text-secondary leading-relaxed mb-4">
              Anyone can build a SUPAPOWAI adapter. Standard interface, test harness, and marketplace listing. New primitives arrive without core updates.
            </p>
            <span className="text-xs font-mono text-spw-coral">Phase 4 → Open marketplace</span>
          </div>

          <div className="eco-card p-6 rounded-xl border border-spw-border bg-spw-bg-card/60 backdrop-blur card-hover">
            <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 bg-spw-purple/10 border border-spw-purple/30">
              <Sparkles className="w-6 h-6 text-spw-purple" />
            </div>
            <h3 className="font-display font-semibold text-lg text-spw-text-primary mb-2">Compound Learning</h3>
            <p className="text-sm text-spw-text-secondary leading-relaxed mb-4">
              Every spw: entry in Memory makes routing smarter. Agents learn which powers work best for which tasks. Capability compounds — it never resets.
            </p>
            <span className="text-xs font-mono text-spw-purple">10+ cycles → measurable improvement</span>
          </div>

          <div className="eco-card p-6 rounded-xl border border-spw-border bg-spw-bg-card/60 backdrop-blur card-hover">
            <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 bg-spw-green/10 border border-spw-green/30">
              <GitBranch className="w-6 h-6 text-spw-green" />
            </div>
            <h3 className="font-display font-semibold text-lg text-spw-text-primary mb-2">Open Source Core</h3>
            <p className="text-sm text-spw-text-secondary leading-relaxed mb-4">
              MIT-licensed core. Community adapters. Commercial superpowers for teams and enterprise. The Supabase model — proven and developer-loved.
            </p>
            <span className="text-xs font-mono text-spw-green">Free → 3 powers, unlimited</span>
          </div>
        </div>
      </div>
    </section>
  );
}
