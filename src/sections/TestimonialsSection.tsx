import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Props { className?: string }

const quotes = [
  {
    text: "We wired 5 primitives in an afternoon. Our agents went from smart-but-useless to fully operational in a single sprint.",
    author: "Alex Chen",
    role: "CTO, Series A GTM Startup",
    avatar: "AC",
  },
  {
    text: "The Keyring solved our biggest headache. We can finally answer 'what are our agents allowed to do?' without a spreadsheet.",
    author: "Maya Rodriguez",
    role: "VP Engineering",
    avatar: "MR",
  },
  {
    text: "Compound learning is real. After two weeks, our research agent routes 40% of queries to better primitives automatically.",
    author: "Jordan Park",
    role: "OpenClaw Core Contributor",
    avatar: "JP",
  },
];

export default function TestimonialsSection({ className }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.from(el.querySelectorAll('.testimonial'), {
      y: 30, opacity: 0, duration: 0.5, stagger: 0.15,
      scrollTrigger: { trigger: el, start: 'top 65%' },
    });
  }, []);

  return (
    <section ref={ref} className={`relative py-32 ${className}`}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-4">
            Builders{' '}
            <span className="spw-gradient-text">talk</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {quotes.map(q => (
            <div key={q.author} className="testimonial p-6 rounded-xl border border-spw-border bg-spw-bg-card/60 backdrop-blur">
              <p className="text-spw-text-secondary leading-relaxed mb-6 italic">"{q.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-spw-coral/20 border border-spw-coral/40 flex items-center justify-center text-sm font-bold text-spw-coral">
                  {q.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-spw-text-primary">{q.author}</div>
                  <div className="text-xs text-spw-text-muted">{q.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
