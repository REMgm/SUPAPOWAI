import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MessageCircle, Server, Globe, Search, Brain, CreditCard, Plug, Radio, Mic, Users, Compass } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Props { className?: string }

const powers = [
  { icon: Mail, name: 'Email', ns: 'spw.email', provider: 'AgentMail', color: '#E94560' },
  { icon: Phone, name: 'Phone', ns: 'spw.phone', provider: 'AgentPhone', color: '#FF6B8A' },
  { icon: MessageCircle, name: 'WhatsApp', ns: 'spw.whatsapp', provider: 'Kapso', color: '#25D366' },
  { icon: Server, name: 'Compute', ns: 'spw.compute', provider: 'Daytona / E2B', color: '#00D4FF' },
  { icon: Globe, name: 'Browser', ns: 'spw.browser', provider: 'Browserbase', color: '#7C3AED' },
  { icon: Compass, name: 'Crawl', ns: 'spw.crawl', provider: 'Firecrawl', color: '#F97316' },
  { icon: Brain, name: 'Memory', ns: 'spw.memory', provider: 'Mem0', color: '#533483' },
  { icon: CreditCard, name: 'Payments', ns: 'spw.pay', provider: 'Sponge', color: '#10B981' },
  { icon: Plug, name: 'SaaS', ns: 'spw.saas', provider: 'Composio', color: '#6366F1' },
  { icon: Radio, name: 'APIs', ns: 'spw.api', provider: 'Orthogonal', color: '#EC4899' },
  { icon: Mic, name: 'Voice', ns: 'spw.voice', provider: 'ElevenLabs', color: '#F59E0B' },
  { icon: Users, name: 'Intel', ns: 'spw.intel', provider: 'Sixtyfour', color: '#14B8A6' },
  { icon: Search, name: 'Search', ns: 'spw.search', provider: 'Exa', color: '#8B5CF6' },
];

export default function PowerGridSection({ className }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.from(el.querySelectorAll('.power-card'), {
      y: 40, opacity: 0, duration: 0.5, stagger: 0.06,
      scrollTrigger: { trigger: el, start: 'top 75%' },
    });
  }, []);

  return (
    <section id="powers" ref={ref} className={`relative py-32 ${className}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-mono text-spw-coral border border-spw-coral/30 bg-spw-coral/5 mb-4">
            13 SUPERPOWERS
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-4">
            The <span className="spw-gradient-text">Power Grid</span>
          </h2>
          <p className="text-spw-text-secondary max-w-2xl mx-auto text-lg">
            Every primitive in the agent economy — accessible through one SDK, governed by one identity.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {powers.map((pw) => {
            const Icon = pw.icon;
            return (
              <div key={pw.ns} className="power-card group relative p-5 rounded-xl border border-spw-border bg-spw-bg-card/60 backdrop-blur hover:border-spw-border-hover card-hover cursor-pointer">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3 transition-colors"
                  style={{ backgroundColor: `${pw.color}15`, border: `1px solid ${pw.color}30` }}>
                  <Icon className="w-5 h-5" style={{ color: pw.color }} />
                </div>
                <h3 className="font-display font-semibold text-spw-text-primary mb-1">{pw.name}</h3>
                <p className="text-xs font-mono text-spw-text-muted mb-2">{pw.ns}.*</p>
                <p className="text-xs text-spw-text-secondary">{pw.provider}</p>

                {/* Hover glow */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                  style={{ boxShadow: `0 0 30px ${pw.color}20, inset 0 0 30px ${pw.color}05` }} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
