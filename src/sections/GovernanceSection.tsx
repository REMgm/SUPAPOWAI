import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Eye, DollarSign, AlertCircle, ShieldCheck } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Props { className?: string }

export default function GovernanceSection({ className }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.from(el.querySelectorAll('.gov-card'), {
      y: 30, opacity: 0, duration: 0.5, stagger: 0.1,
      scrollTrigger: { trigger: el, start: 'top 65%' },
    });
  }, []);

  const cards = [
    {
      icon: Eye,
      title: 'Full Audit Trail',
      desc: 'Every agent action traced: power used, permissions consumed, data touched, outcome. SOC 2 ready.',
      color: '#E94560',
    },
    {
      icon: DollarSign,
      title: 'Spend Controls',
      desc: 'Per-agent, per-power spending limits. Alerts at 50%, 80%, 100%. Auto-pause on budget breach.',
      color: '#27AE60',
    },
    {
      icon: AlertCircle,
      title: 'Circuit Breakers',
      desc: '5 failures in 60s = circuit opens. Auto-recovery probe after 30s. Agents never hang on a dead primitive.',
      color: '#F2994A',
    },
    {
      icon: ShieldCheck,
      title: 'Zero Trust',
      desc: 'Permission denied by default. Explicit allow per power, per action. Keyrings are cryptographically bound.',
      color: '#00D4FF',
    },
  ];

  return (
    <section id="governance" ref={ref} className={`relative py-32 ${className}`}>
      <div className="absolute inset-0 spw-grid-bg opacity-20" />
      <div className="relative max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-mono text-spw-warn border border-spw-warn/30 bg-spw-warn/5 mb-4">
            GOVERNANCE
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-4">
            Enterprise-grade.{' '}
            <span className="spw-gradient-text">From day one.</span>
          </h2>
          <p className="text-spw-text-secondary max-w-2xl mx-auto text-lg">
            Your VP Eng asks "what are our agents allowed to do?" — SUPAPOWAI has the answer.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {cards.map(c => {
            const Icon = c.icon;
            return (
              <div key={c.title} className="gov-card p-6 rounded-xl border border-spw-border bg-spw-bg-card/60 backdrop-blur card-hover">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${c.color}15`, border: `1px solid ${c.color}30` }}>
                    <Icon className="w-6 h-6" style={{ color: c.color }} />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg text-spw-text-primary mb-2">{c.title}</h3>
                    <p className="text-sm text-spw-text-secondary leading-relaxed">{c.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
