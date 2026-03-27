import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Zap, ArrowRight, Github } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Props { className?: string }

export default function FinalCTASection({ className }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.from(el.querySelector('.cta-block'), {
      y: 30, opacity: 0, duration: 0.7,
      scrollTrigger: { trigger: el, start: 'top 70%' },
    });
  }, []);

  return (
    <section id="cta" ref={ref} className={`relative py-32 ${className}`}>
      <div className="max-w-4xl mx-auto px-6">
        <div className="cta-block relative rounded-2xl border border-spw-border overflow-hidden">
          {/* Background effects */}
          <div className="absolute inset-0 spw-grid-bg opacity-30" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-spw-glow-radial opacity-50" />

          <div className="relative z-10 p-12 md:p-16 text-center">
            <div className="w-16 h-16 rounded-2xl bg-spw-coral flex items-center justify-center mx-auto mb-8 spw-glow">
              <Zap className="w-8 h-8 text-white" />
            </div>

            <h2 className="font-display font-bold text-4xl md:text-5xl mb-4">
              Ready to give your agents{' '}
              <span className="spw-gradient-text">supapowai</span>?
            </h2>
            <p className="text-spw-text-secondary text-lg mb-10 max-w-xl mx-auto">
              One command. Ninety seconds. Thirteen superpowers. Start building agents that don't just think — they act.
            </p>

            {/* CLI prompt */}
            <div className="max-w-md mx-auto mb-8 rounded-lg border border-spw-border bg-spw-bg-primary/80 backdrop-blur p-4">
              <code className="text-sm font-mono">
                <span className="text-spw-green">$</span>{' '}
                <span className="text-spw-text-primary">npx supapowai init</span>
              </code>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="https://github.com/REMgm/SUPAPOWAI" target="_blank" rel="noopener noreferrer"
                className="group flex items-center gap-2 px-8 py-3.5 rounded-xl bg-spw-coral text-white font-semibold text-lg hover:bg-spw-coral-light transition-all spw-glow">
                Get Early Access
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="https://github.com/REMgm/SUPAPOWAI" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-8 py-3.5 rounded-xl border border-spw-border text-spw-text-primary hover:border-spw-border-hover hover:bg-spw-bg-card transition-all">
                <Github className="w-5 h-5" />
                Star on GitHub
              </a>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-6 h-6 rounded bg-spw-coral flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-sm text-spw-text-primary">
              SUPA<span className="text-spw-coral">POW</span>AI
            </span>
          </div>
          <p className="text-xs text-spw-text-muted">
            Built by Monks 4.0  ·  Agentic Transformation Practice  ·  2026
          </p>
        </div>
      </div>
    </section>
  );
}
