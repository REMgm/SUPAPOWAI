import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Activity, CheckCircle, AlertTriangle, Clock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Props { className?: string }

const traceEntries = [
  { agent: 'SDR Agent', power: 'spw.email.send', status: 'success', latency: '120ms', time: '2s ago' },
  { agent: 'Research Agent', power: 'spw.search.query', status: 'success', latency: '340ms', time: '5s ago' },
  { agent: 'SDR Agent', power: 'spw.phone.call', status: 'success', latency: '890ms', time: '12s ago' },
  { agent: 'Content Agent', power: 'spw.memory.recall', status: 'success', latency: '45ms', time: '18s ago' },
  { agent: 'Research Agent', power: 'spw.browser.extract', status: 'warning', latency: '2.1s', time: '25s ago' },
  { agent: 'SDR Agent', power: 'spw.intel.enrich', status: 'success', latency: '560ms', time: '30s ago' },
];

export default function LiveMonitorSection({ className }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [activeEntries, setActiveEntries] = useState(3);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    ScrollTrigger.create({
      trigger: el,
      start: 'top 60%',
      onEnter: () => {
        const interval = setInterval(() => {
          setActiveEntries(prev => {
            if (prev >= traceEntries.length) { clearInterval(interval); return prev; }
            return prev + 1;
          });
        }, 400);
      },
      once: true,
    });

    gsap.from(el.querySelector('.monitor-panel'), {
      y: 40, opacity: 0, duration: 0.7,
      scrollTrigger: { trigger: el, start: 'top 70%' },
    });
  }, []);

  return (
    <section ref={ref} className={`relative py-32 ${className}`}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-mono text-spw-purple border border-spw-purple/30 bg-spw-purple/5 mb-4">
              TRACE STREAM
            </span>
            <h2 className="font-display font-bold text-4xl md:text-5xl mb-6">
              See everything.{' '}
              <span className="spw-gradient-text">Miss nothing.</span>
            </h2>
            <p className="text-spw-text-secondary text-lg mb-6 leading-relaxed">
              Every agent action through SUPAPOWAI is traced in real-time. Which power was used, what permissions were consumed, what the outcome was. Not a server log — a mission log.
            </p>
            <div className="grid grid-cols-3 gap-4">
              {[
                { val: '<5ms', label: 'Capture overhead' },
                { val: '<2s', label: 'Stream latency' },
                { val: '90d', label: 'Retention' },
              ].map(s => (
                <div key={s.label} className="p-3 rounded-lg bg-spw-bg-card border border-spw-border text-center">
                  <div className="font-display font-bold text-xl text-spw-coral">{s.val}</div>
                  <div className="text-xs text-spw-text-muted mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Live trace */}
          <div className="monitor-panel rounded-xl border border-spw-border bg-spw-bg-card/80 backdrop-blur overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-spw-border">
              <Activity className="w-4 h-4 text-spw-coral" />
              <span className="text-sm font-mono text-spw-text-secondary">Trace Stream</span>
              <span className="ml-auto flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-spw-green animate-pulse" />
                <span className="text-xs text-spw-green">Live</span>
              </span>
            </div>
            <div className="divide-y divide-spw-border">
              {traceEntries.slice(0, activeEntries).map((entry, i) => (
                <div key={i} className="flex items-center gap-3 px-4 py-3 animate-fade-in">
                  {entry.status === 'success'
                    ? <CheckCircle className="w-4 h-4 text-spw-green shrink-0" />
                    : <AlertTriangle className="w-4 h-4 text-spw-warn shrink-0" />}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-spw-text-primary truncate">{entry.agent}</span>
                      <span className="text-xs font-mono text-spw-purple">{entry.power}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs font-mono text-spw-text-muted">{entry.latency}</span>
                    <span className="flex items-center gap-1 text-xs text-spw-text-muted">
                      <Clock className="w-3 h-3" />{entry.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
