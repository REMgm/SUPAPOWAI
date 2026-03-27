import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { KeyRound, Shield, Lock, Timer } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Props { className?: string }

export default function AgentIdentitySection({ className }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.from(el.querySelectorAll('.keyring-feat'), {
      y: 30, opacity: 0, duration: 0.5, stagger: 0.12,
      scrollTrigger: { trigger: el, start: 'top 65%' },
    });
  }, []);

  const features = [
    { icon: Shield, title: 'Scoped Permissions', desc: 'Grant email to one agent, payments to another. Per-power, per-action granularity.', color: '#E94560' },
    { icon: Lock, title: 'Encrypted Credentials', desc: 'AES-256 at rest. Credentials never appear in logs, traces, or error messages.', color: '#533483' },
    { icon: Timer, title: 'Time-Scoped Tokens', desc: 'Keyrings that expire after N hours. Auto-revoke for temporary agent missions.', color: '#00D4FF' },
    { icon: KeyRound, title: 'Template Presets', desc: 'SDR Agent, Research Agent, Content Agent — assign a template, get instant permissions.', color: '#27AE60' },
  ];

  return (
    <section ref={ref} className={`relative py-32 ${className}`}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-mono text-spw-cyan border border-spw-cyan/30 bg-spw-cyan/5 mb-4">
            THE KEYRING
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-4">
            One identity.{' '}
            <span className="spw-gradient-text">Total control.</span>
          </h2>
          <p className="text-spw-text-secondary max-w-2xl mx-auto text-lg">
            Every agent gets a Keyring — a portable identity carrying permissions, spending limits, and audit trails. The trust layer the agent economy was missing.
          </p>
        </div>

        {/* Keyring JSON preview */}
        <div className="max-w-2xl mx-auto mb-16 rounded-xl border border-spw-border bg-spw-bg-card/80 backdrop-blur overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-2.5 border-b border-spw-border">
            <KeyRound className="w-4 h-4 text-spw-coral" />
            <span className="text-xs font-mono text-spw-text-muted">spw.config.json — Keyring</span>
          </div>
          <pre className="p-5 text-sm font-mono leading-relaxed overflow-x-auto">
<span className="text-spw-text-muted">{'{'}</span>
<span className="text-spw-text-muted">  "keyring"</span><span className="text-spw-text-muted">: {'{'}</span>
<span className="text-spw-purple">    "id"</span>: <span className="text-spw-green">"sdr-agent-01"</span>,
<span className="text-spw-purple">    "template"</span>: <span className="text-spw-green">"sdr"</span>,
<span className="text-spw-purple">    "permissions"</span>: {'{'}
<span className="text-spw-coral">      "spw.email.*"</span>: <span className="text-spw-green">"allow"</span>,
<span className="text-spw-coral">      "spw.phone.call"</span>: <span className="text-spw-green">"allow"</span>,
<span className="text-spw-coral">      "spw.pay.*"</span>: <span className="text-spw-warn">"deny"</span>
    {'}'},
<span className="text-spw-purple">    "limits"</span>: {'{'}
<span className="text-spw-text-secondary">      "spw.email"</span>: {'{'} <span className="text-spw-cyan">"rate"</span>: <span className="text-spw-green">"100/hour"</span> {'}'},
<span className="text-spw-text-secondary">      "spw.phone"</span>: {'{'} <span className="text-spw-cyan">"spend"</span>: <span className="text-spw-green">"$50/day"</span> {'}'}
    {'}'}
  {'}'}
{'}'}
          </pre>
        </div>

        {/* Feature cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map(f => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="keyring-feat p-5 rounded-xl border border-spw-border bg-spw-bg-card/60 backdrop-blur card-hover">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${f.color}15`, border: `1px solid ${f.color}30` }}>
                  <Icon className="w-5 h-5" style={{ color: f.color }} />
                </div>
                <h3 className="font-display font-semibold text-spw-text-primary mb-2">{f.title}</h3>
                <p className="text-sm text-spw-text-secondary leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
