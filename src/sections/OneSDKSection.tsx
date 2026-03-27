import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Props { className?: string }

const tabs = [
  {
    id: 'claude',
    label: 'Claude Code',
    code: `# Initialize SUPAPOWAI
$ npx supapowai init
⚡ SUPAPOWAI initialized

# Connect your first superpowers
$ spw connect email search memory
⚡ Email superpower connected
⚡ Search superpower connected
⚡ Memory superpower connected

# Start the MCP server
$ spw serve
▶ Serving 3 superpowers on localhost:3847

# Add to Claude Code — done.
$ claude mcp add supapowai http://localhost:3847`,
  },
  {
    id: 'openclaw',
    label: 'OpenClaw',
    code: `# Install the skills package
$ npm install @supapowai/openclaw-skills

# In your OpenClaw config:
{
  "skills": ["@supapowai/openclaw-skills"],
  "keyring": "./spw.config.json"
}

# All 13 powers are now OpenClaw Skills.
# Compound Autonomy Loop stores spw: lessons
# in Memory automatically.

# Your agent just got 13 superpowers.`,
  },
  {
    id: 'custom',
    label: 'Agent SDK',
    code: `import { SupapowaiClient } from '@supapowai/sdk';

const spw = new SupapowaiClient({
  keyring: './spw.config.json'
});

// Search + Memory + Email in one flow
const results = await spw.search.query(
  'competitor pricing for AI tools'
);

await spw.memory.store({
  key: 'pricing-research',
  data: results
});

await spw.email.send({
  to: 'team@company.com',
  subject: 'Competitor Pricing Analysis',
  body: results.summary
});`,
  },
];

export default function OneSDKSection({ className }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState('claude');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.from(el.querySelector('.sdk-block'), {
      y: 40, opacity: 0, duration: 0.7,
      scrollTrigger: { trigger: el, start: 'top 65%' },
    });
  }, []);

  const active = tabs.find(t => t.id === activeTab) || tabs[0];

  return (
    <section id="sdk" ref={ref} className={`relative py-32 ${className}`}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-mono text-spw-green border border-spw-green/30 bg-spw-green/5 mb-4">
            ONE SDK
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-4">
            Works with{' '}
            <span className="spw-gradient-text">everything</span>
          </h2>
          <p className="text-spw-text-secondary max-w-2xl mx-auto text-lg">
            Claude Code via MCP. OpenClaw via Skills. Custom agents via SDK. One integration, every superpower.
          </p>
        </div>

        <div className="sdk-block rounded-xl border border-spw-border bg-spw-bg-card/80 backdrop-blur overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-spw-border">
            {tabs.map(t => (
              <button key={t.id} onClick={() => setActiveTab(t.id)}
                className={`flex-1 px-6 py-3 text-sm font-mono transition-colors ${
                  activeTab === t.id
                    ? 'text-spw-coral border-b-2 border-spw-coral bg-spw-coral/5'
                    : 'text-spw-text-muted hover:text-spw-text-secondary'
                }`}>
                {t.label}
              </button>
            ))}
          </div>

          {/* Code */}
          <pre className="p-6 text-sm font-mono leading-relaxed overflow-x-auto min-h-[360px]">
            <code className="text-spw-text-secondary">{active.code}</code>
          </pre>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-3 gap-4 mt-8">
          {[
            { val: '<90s', label: 'Time to first superpower' },
            { val: '50ms', label: 'Max adapter overhead' },
            { val: '13', label: 'Powers, one connection' },
          ].map(s => (
            <div key={s.label} className="text-center p-4 rounded-lg border border-spw-border bg-spw-bg-card/40">
              <div className="font-display font-bold text-2xl text-spw-coral">{s.val}</div>
              <div className="text-xs text-spw-text-muted mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
