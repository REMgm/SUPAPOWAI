import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MessageCircle, Server, Globe, Search, Brain, CreditCard, Plug, Radio, Mic, Users, Compass, X, ExternalLink, Zap, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Props { className?: string }

interface Power {
  icon: typeof Mail;
  name: string;
  ns: string;
  provider: string;
  color: string;
  tagline: string;
  description: string;
  capabilities: string[];
  useCases: string[];
  integration: string;
  providerUrl: string;
}

const powers: Power[] = [
  {
    icon: Mail,
    name: 'Email',
    ns: 'spw.email',
    provider: 'AgentMail',
    color: '#E94560',
    tagline: 'Agents that send, receive, and manage email autonomously.',
    description: 'The Email superpower gives your agents a dedicated inbox — not a forwarding alias, a real programmable mailbox. Agents can compose contextual outreach, process inbound messages, extract attachments, manage threads, and even handle calendar invites. Every email action flows through the Keyring, so permissions, rate limits, and audit trails are enforced automatically.',
    capabilities: [
      'Send and receive emails from a dedicated agent mailbox',
      'Parse inbound messages — extract intent, entities, attachments',
      'Thread-aware replies that maintain conversation context',
      'Template engine for personalized bulk outreach with merge fields',
      'Attachment handling — read PDFs, images, CSVs from inbound mail',
      'Calendar invite processing (accept, decline, propose new time)',
    ],
    useCases: [
      'SDR agents that send personalized cold outreach at scale',
      'Support agents that auto-triage and respond to inbound tickets',
      'Ops agents that process invoices, POs, and vendor communications',
      'Research agents that subscribe to newsletters and summarize content',
    ],
    integration: 'spw.email.send({ to, subject, body, attachments })\nspw.email.inbox.list({ unread: true })\nspw.email.thread.reply({ threadId, body })',
    providerUrl: 'https://agentmail.to',
  },
  {
    icon: Phone,
    name: 'Phone',
    ns: 'spw.phone',
    provider: 'AgentPhone',
    color: '#FF6B8A',
    tagline: 'Voice and SMS for agents that need to reach people in the real world.',
    description: 'The Phone superpower gives agents a real phone number with voice and SMS capabilities. Agents can make outbound calls with natural-sounding voice, receive calls with programmable IVR trees, and send/receive text messages. Call recordings are transcribed in real-time and fed back into the agent\'s memory for continuous context building.',
    capabilities: [
      'Outbound calls with AI-generated natural voice',
      'Inbound call handling with programmable routing',
      'SMS send and receive with conversation threading',
      'Real-time call transcription and sentiment analysis',
      'Call recording storage with automatic summarization',
      'DTMF tone navigation for interacting with automated systems',
    ],
    useCases: [
      'Sales agents that qualify leads via phone conversation',
      'Appointment scheduling agents that call to confirm bookings',
      'Alert agents that escalate critical issues via phone call',
      'Survey agents that conduct voice-based feedback collection',
    ],
    integration: 'spw.phone.call({ to, script, voice: "nova" })\nspw.phone.sms.send({ to, body })\nspw.phone.recording.transcribe({ callId })',
    providerUrl: 'https://agentphone.ai',
  },
  {
    icon: MessageCircle,
    name: 'WhatsApp',
    ns: 'spw.whatsapp',
    provider: 'Kapso',
    color: '#25D366',
    tagline: 'Reach 2 billion users through the world\'s most popular messaging platform.',
    description: 'The WhatsApp superpower connects agents to the WhatsApp Business API through Kapso\'s infrastructure. Agents can send rich messages (text, images, documents, interactive buttons), manage conversations across multiple numbers, and build sophisticated conversational flows. Template messages are pre-approved for compliance, and session messages support free-form interaction within 24-hour windows.',
    capabilities: [
      'Send and receive text, image, document, and location messages',
      'Interactive message types — buttons, lists, quick replies',
      'Template message management with variable substitution',
      'Multi-number support for different agent personas',
      'Conversation session tracking within 24-hour windows',
      'Webhook-driven real-time message delivery and read receipts',
    ],
    useCases: [
      'Customer support agents handling inquiries on WhatsApp',
      'E-commerce agents sending order updates and shipping notifications',
      'Onboarding agents guiding new users through product setup',
      'Community agents managing group conversations and announcements',
    ],
    integration: 'spw.whatsapp.send({ to, type: "text", body })\nspw.whatsapp.send({ to, type: "template", name, params })\nspw.whatsapp.conversations.list()',
    providerUrl: 'https://kapso.ai',
  },
  {
    icon: Server,
    name: 'Compute',
    ns: 'spw.compute',
    provider: 'Daytona / E2B',
    color: '#00D4FF',
    tagline: 'Secure, sandboxed code execution environments that spin up in milliseconds.',
    description: 'The Compute superpower gives agents access to ephemeral, sandboxed compute environments. Agents can spin up isolated containers to run code, install packages, process data, and execute multi-step workflows — all without risking the host system. Environments are pre-warmed for instant startup, support multiple runtimes (Python, Node, Go, Rust), and persist filesystem state across steps within a session.',
    capabilities: [
      'Ephemeral sandboxed containers with sub-second cold starts',
      'Multi-runtime support — Python, Node.js, Go, Rust, Java',
      'Persistent filesystem within sessions for multi-step workflows',
      'Package installation (pip, npm, cargo) with dependency caching',
      'File upload/download for processing data in the sandbox',
      'Resource limits (CPU, memory, time) enforced via Keyring policy',
    ],
    useCases: [
      'Data analysis agents that run Python notebooks on uploaded CSVs',
      'Code generation agents that compile and test before delivering',
      'DevOps agents that execute deployment scripts in isolated environments',
      'Research agents that run simulations and statistical models',
    ],
    integration: 'spw.compute.sandbox.create({ runtime: "python:3.12" })\nspw.compute.exec({ sandboxId, code, timeout: 30000 })\nspw.compute.fs.upload({ sandboxId, path, data })',
    providerUrl: 'https://daytona.io',
  },
  {
    icon: Globe,
    name: 'Browser',
    ns: 'spw.browser',
    provider: 'Browserbase',
    color: '#7C3AED',
    tagline: 'Headless browsers in the cloud — agents that can navigate, click, and extract.',
    description: 'The Browser superpower provides agents with cloud-hosted headless browser sessions. Agents can navigate to URLs, interact with page elements (click, type, scroll), take screenshots, and extract structured data from web pages. Sessions include stealth features to bypass bot detection, residential proxy rotation, and CAPTCHA solving. Browser contexts persist cookies and local storage across page navigations within a session.',
    capabilities: [
      'Cloud-hosted Chromium sessions with full DOM interaction',
      'Page navigation, clicking, typing, scrolling, and form filling',
      'Screenshot capture and visual page analysis',
      'Structured data extraction from any web page',
      'Stealth mode with anti-bot-detection fingerprinting',
      'Residential proxy rotation and CAPTCHA solving',
    ],
    useCases: [
      'Research agents that browse and extract information from websites',
      'QA agents that test web applications across different scenarios',
      'Monitoring agents that check competitor pricing and content changes',
      'Data agents that scrape structured information from web portals',
    ],
    integration: 'spw.browser.session.create({ stealth: true })\nspw.browser.navigate({ sessionId, url })\nspw.browser.interact({ sessionId, action: "click", selector: "#submit" })',
    providerUrl: 'https://browserbase.com',
  },
  {
    icon: Compass,
    name: 'Crawl',
    ns: 'spw.crawl',
    provider: 'Firecrawl',
    color: '#F97316',
    tagline: 'Turn any website into clean, structured, LLM-ready data.',
    description: 'The Crawl superpower converts messy web pages into clean, structured data optimized for LLM consumption. Unlike the Browser power (which controls a browser), Crawl is purpose-built for data extraction at scale. It handles JavaScript-rendered pages, follows pagination, respects robots.txt, and returns markdown, structured JSON, or raw HTML. Crawl jobs can spider entire sites with configurable depth limits and URL pattern filters.',
    capabilities: [
      'Single-page scraping with JavaScript rendering',
      'Multi-page crawling with depth limits and URL filters',
      'Output formats — clean markdown, structured JSON, raw HTML',
      'Automatic pagination detection and following',
      'robots.txt compliance and rate limiting',
      'Sitemap-aware crawling for comprehensive site coverage',
    ],
    useCases: [
      'Knowledge agents that index documentation sites for RAG pipelines',
      'Competitive intelligence agents that track competitor content',
      'Content agents that aggregate industry news and analysis',
      'Migration agents that extract structured content from legacy websites',
    ],
    integration: 'spw.crawl.scrape({ url, format: "markdown" })\nspw.crawl.crawl({ url, maxDepth: 3, include: ["/docs/*"] })\nspw.crawl.map({ url })',
    providerUrl: 'https://firecrawl.dev',
  },
  {
    icon: Brain,
    name: 'Memory',
    ns: 'spw.memory',
    provider: 'Mem0',
    color: '#533483',
    tagline: 'Persistent, contextual memory that compounds with every agent interaction.',
    description: 'The Memory superpower gives agents long-term, user-scoped memory that persists across conversations and sessions. Unlike simple key-value stores, Memory uses semantic indexing to store and retrieve context — agent preferences, conversation history, learned patterns, and user relationships. Every memory entry is tagged with metadata (timestamp, source, confidence) and is searchable via natural language queries. This is the foundation of the Compound Autonomy Loop: every cycle stores lessons that inform future execution.',
    capabilities: [
      'Semantic memory storage with automatic embedding and indexing',
      'Natural language memory retrieval — "What does this user prefer?"',
      'User-scoped and agent-scoped memory isolation',
      'Memory decay and relevance scoring over time',
      'Structured memory types — facts, preferences, events, relationships',
      'Cross-session memory persistence with configurable retention policies',
    ],
    useCases: [
      'Personal assistant agents that remember user preferences and context',
      'Sales agents that track prospect interactions across touchpoints',
      'Support agents that recall customer history without re-asking',
      'Learning agents that improve performance by storing successful strategies',
    ],
    integration: 'spw.memory.add({ content, metadata: { type: "preference" } })\nspw.memory.search({ query: "user timezone", limit: 5 })\nspw.memory.list({ userId, type: "fact" })',
    providerUrl: 'https://mem0.ai',
  },
  {
    icon: CreditCard,
    name: 'Payments',
    ns: 'spw.pay',
    provider: 'Sponge',
    color: '#10B981',
    tagline: 'Agents that can spend money — with budgets, approvals, and full audit trails.',
    description: 'The Payments superpower gives agents the ability to make financial transactions within strictly defined budgets and approval workflows. Agents can purchase SaaS subscriptions, pay invoices, tip service providers, or fund advertising campaigns — all governed by Keyring spending limits. Every transaction generates an immutable audit entry with the agent ID, amount, vendor, and authorization chain. Multi-sig approval workflows can require human sign-off above configurable thresholds.',
    capabilities: [
      'Agent-initiated payments within Keyring budget limits',
      'Multi-currency support with automatic conversion',
      'Recurring payment scheduling and subscription management',
      'Multi-sig approval workflows for high-value transactions',
      'Real-time balance tracking and budget burn rate monitoring',
      'Immutable transaction audit log with full authorization chain',
    ],
    useCases: [
      'Marketing agents that autonomously manage ad spend across platforms',
      'Procurement agents that process purchase orders and vendor payments',
      'HR agents that manage expense reimbursements and stipend distribution',
      'Operations agents that scale infrastructure spending based on demand',
    ],
    integration: 'spw.pay.send({ to, amount, currency: "USD", memo })\nspw.pay.balance()\nspw.pay.transactions.list({ since: "2026-01-01" })',
    providerUrl: 'https://sponge.ai',
  },
  {
    icon: Plug,
    name: 'SaaS',
    ns: 'spw.saas',
    provider: 'Composio',
    color: '#6366F1',
    tagline: 'One adapter to connect agents to 250+ SaaS tools — Slack, Salesforce, Jira, and beyond.',
    description: 'The SaaS superpower is the universal connector. Through Composio\'s adapter layer, agents can authenticate with and operate within 250+ popular SaaS applications. Instead of building custom integrations for each tool, agents use a standardized action interface: every SaaS action (create a Jira ticket, post to Slack, update a Salesforce record) is exposed through a consistent schema. OAuth flows are handled automatically, and credential rotation is managed by the Keyring.',
    capabilities: [
      '250+ pre-built SaaS integrations with standardized action schemas',
      'Automatic OAuth 2.0 authentication and token refresh',
      'Bi-directional sync — read from and write to connected tools',
      'Webhook listeners for real-time event-driven agent triggers',
      'Credential rotation and secure storage via Keyring',
      'Custom connector SDK for internal tools and private APIs',
    ],
    useCases: [
      'Workflow agents that orchestrate across Slack, Jira, and GitHub',
      'CRM agents that keep Salesforce, HubSpot, and outreach tools in sync',
      'Reporting agents that aggregate data from multiple SaaS dashboards',
      'Onboarding agents that provision accounts across 10+ internal tools',
    ],
    integration: 'spw.saas.execute({ app: "slack", action: "send_message", params: { channel, text } })\nspw.saas.auth({ app: "salesforce" })\nspw.saas.list({ category: "crm" })',
    providerUrl: 'https://composio.dev',
  },
  {
    icon: Radio,
    name: 'APIs',
    ns: 'spw.api',
    provider: 'Orthogonal',
    color: '#EC4899',
    tagline: 'Discover, understand, and call any REST or GraphQL API without pre-configuration.',
    description: 'The APIs superpower enables agents to interact with arbitrary REST and GraphQL APIs without requiring pre-built integrations. Orthogonal\'s API intelligence layer automatically discovers API schemas (OpenAPI, GraphQL introspection), understands endpoint semantics, handles authentication patterns, and manages rate limits. Agents describe what they want to accomplish in natural language, and the API power translates that into the correct HTTP calls with proper headers, auth tokens, and request bodies.',
    capabilities: [
      'Automatic API schema discovery from OpenAPI specs and documentation',
      'Natural language to API call translation',
      'Authentication handling — API keys, OAuth, JWT, custom headers',
      'Rate limit awareness with automatic backoff and retry',
      'Response parsing and structured data extraction',
      'GraphQL query generation from natural language descriptions',
    ],
    useCases: [
      'Integration agents that connect to any third-party API on-demand',
      'Data agents that pull from internal APIs without custom connectors',
      'Testing agents that exercise API endpoints for QA validation',
      'Automation agents that chain multiple API calls into workflows',
    ],
    integration: 'spw.api.call({ url, method: "POST", headers, body })\nspw.api.discover({ url: "https://api.example.com" })\nspw.api.graphql({ endpoint, query, variables })',
    providerUrl: 'https://orthogonal.io',
  },
  {
    icon: Mic,
    name: 'Voice',
    ns: 'spw.voice',
    provider: 'ElevenLabs',
    color: '#F59E0B',
    tagline: 'Ultra-realistic voice synthesis and speech recognition for natural agent interactions.',
    description: 'The Voice superpower provides agents with state-of-the-art text-to-speech and speech-to-text capabilities powered by ElevenLabs. Agents can generate human-quality audio in 29+ languages with customizable voices, emotional inflection, and pacing control. Real-time speech-to-text converts audio input into text with punctuation, speaker diarization, and word-level timestamps. Voice cloning allows organizations to create consistent brand voices for their agent fleet.',
    capabilities: [
      'Text-to-speech in 29+ languages with 50+ built-in voices',
      'Real-time speech-to-text with speaker diarization',
      'Custom voice cloning for branded agent personas',
      'Emotional inflection control — tone, pace, emphasis',
      'Streaming audio generation for real-time conversations',
      'Audio format flexibility — MP3, WAV, OGG, PCM',
    ],
    useCases: [
      'Podcast agents that generate audio content from written scripts',
      'Accessibility agents that convert documents to spoken audio',
      'Training agents that deliver audio learning materials',
      'IVR agents that provide natural-sounding voice menus',
    ],
    integration: 'spw.voice.speak({ text, voice: "aria", model: "eleven_turbo" })\nspw.voice.transcribe({ audio, language: "en" })\nspw.voice.clone({ name: "brand-voice", samples: [audioUrl] })',
    providerUrl: 'https://elevenlabs.io',
  },
  {
    icon: Users,
    name: 'Intel',
    ns: 'spw.intel',
    provider: 'Sixtyfour',
    color: '#14B8A6',
    tagline: 'Market intelligence and competitive data for agents that need to know the landscape.',
    description: 'The Intel superpower connects agents to real-time market intelligence, competitive data, and business insights through Sixtyfour\'s data platform. Agents can research companies (funding, headcount, tech stack, recent news), track market trends, monitor competitor movements, and enrich lead data with firmographic and technographic attributes. Intel feeds directly into Memory, so insights compound over time and inform future agent decisions.',
    capabilities: [
      'Company research — funding, headcount, tech stack, leadership',
      'Competitive monitoring with change detection and alerts',
      'Technographic profiling — what tools does a company use?',
      'Firmographic enrichment — industry, revenue, employee count',
      'News and event tracking with relevance scoring',
      'Contact data enrichment for lead qualification',
    ],
    useCases: [
      'Sales agents that research prospects before outreach',
      'Competitive intelligence agents that track market movements',
      'Due diligence agents that compile investment research',
      'Market research agents that identify emerging trends and players',
    ],
    integration: 'spw.intel.company({ domain: "acme.com" })\nspw.intel.competitors({ domain: "acme.com", limit: 10 })\nspw.intel.enrich({ email: "ceo@acme.com" })',
    providerUrl: 'https://sixtyfour.ai',
  },
  {
    icon: Search,
    name: 'Search',
    ns: 'spw.search',
    provider: 'Exa',
    color: '#8B5CF6',
    tagline: 'Neural search that understands meaning, not just keywords.',
    description: 'The Search superpower gives agents access to Exa\'s neural search engine — a search system built specifically for AI that understands semantic meaning rather than just matching keywords. Agents can search the web, academic papers, news, and custom corpora with natural language queries and get back highly relevant, content-rich results. Unlike traditional search APIs that return snippets, Exa returns full page content, making it ideal for RAG pipelines and deep research workflows.',
    capabilities: [
      'Neural/semantic search across the full web index',
      'Content-rich results — full page text, not just snippets',
      'Domain and date filtering for targeted research',
      'Similarity search — "find pages similar to this URL"',
      'Auto-prompt optimization for better retrieval quality',
      'Category filters — news, academic, company, person',
    ],
    useCases: [
      'Research agents that find and synthesize information on any topic',
      'RAG agents that retrieve relevant context for question answering',
      'News monitoring agents that track specific topics and entities',
      'Content agents that discover source material for writing tasks',
    ],
    integration: 'spw.search.query({ q: "latest advances in protein folding", numResults: 10 })\nspw.search.similar({ url: "https://arxiv.org/abs/..." })\nspw.search.contents({ ids: [resultId1, resultId2] })',
    providerUrl: 'https://exa.ai',
  },
];

export default function PowerGridSection({ className }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [selectedPower, setSelectedPower] = useState<Power | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.from(el.querySelectorAll('.power-card'), {
      y: 40, opacity: 0, duration: 0.5, stagger: 0.06,
      scrollTrigger: { trigger: el, start: 'top 75%' },
    });
  }, []);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedPower) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [selectedPower]);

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
              <div
                key={pw.ns}
                onClick={() => setSelectedPower(pw)}
                className="power-card group relative p-5 rounded-xl border border-spw-border bg-spw-bg-card/60 backdrop-blur hover:border-spw-border-hover card-hover cursor-pointer transition-all duration-200 hover:scale-[1.03]"
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3 transition-colors"
                  style={{ backgroundColor: `${pw.color}15`, border: `1px solid ${pw.color}30` }}>
                  <Icon className="w-5 h-5" style={{ color: pw.color }} />
                </div>
                <h3 className="font-display font-semibold text-spw-text-primary mb-1">{pw.name}</h3>
                <p className="text-xs font-mono text-spw-text-muted mb-2">{pw.ns}.*</p>
                <p className="text-xs text-spw-text-secondary">{pw.provider}</p>

                {/* Click hint */}
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRight className="w-3.5 h-3.5 text-spw-text-muted" />
                </div>

                {/* Hover glow */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                  style={{ boxShadow: `0 0 30px ${pw.color}20, inset 0 0 30px ${pw.color}05` }} />
              </div>
            );
          })}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedPower && (
        <PowerDetailModal power={selectedPower} onClose={() => setSelectedPower(null)} />
      )}
    </section>
  );
}

function PowerDetailModal({ power, onClose }: { power: Power; onClose: () => void }) {
  const Icon = power.icon;
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const panel = panelRef.current;
    if (!overlay || !panel) return;

    gsap.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.25 });
    gsap.fromTo(panel, { opacity: 0, y: 40, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: 'power2.out' });
  }, []);

  const handleClose = () => {
    const overlay = overlayRef.current;
    const panel = panelRef.current;
    if (overlay && panel) {
      gsap.to(panel, { opacity: 0, y: 20, scale: 0.97, duration: 0.2 });
      gsap.to(overlay, { opacity: 0, duration: 0.2, onComplete: onClose });
    } else {
      onClose();
    }
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8"
      onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      {/* Panel */}
      <div
        ref={panelRef}
        className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-2xl border border-spw-border bg-spw-bg-primary"
        style={{ boxShadow: `0 0 80px ${power.color}15, 0 25px 50px rgba(0,0,0,0.5)` }}
      >
        {/* Header with gradient accent */}
        <div className="sticky top-0 z-10 bg-spw-bg-primary/95 backdrop-blur-xl border-b border-spw-border">
          <div className="flex items-center justify-between p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${power.color}20`, border: `1px solid ${power.color}40` }}>
                <Icon className="w-6 h-6" style={{ color: power.color }} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display font-bold text-xl text-spw-text-primary">{power.name}</h3>
                  <span className="px-2 py-0.5 rounded-md text-xs font-mono bg-spw-bg-card border border-spw-border text-spw-text-muted">
                    {power.ns}.*
                  </span>
                </div>
                <p className="text-sm text-spw-text-secondary mt-0.5">Powered by {power.provider}</p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="w-10 h-10 rounded-xl border border-spw-border bg-spw-bg-card flex items-center justify-center text-spw-text-muted hover:text-spw-text-primary hover:border-spw-border-hover transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-8">
          {/* Tagline */}
          <div className="flex items-start gap-3">
            <Zap className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: power.color }} />
            <p className="text-lg font-medium text-spw-text-primary leading-relaxed">
              {power.tagline}
            </p>
          </div>

          {/* Description */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-spw-text-muted mb-3">Overview</h4>
            <p className="text-spw-text-secondary leading-relaxed">
              {power.description}
            </p>
          </div>

          {/* Capabilities */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-spw-text-muted mb-4">Capabilities</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {power.capabilities.map((cap, i) => (
                <div key={i} className="flex items-start gap-2.5 p-3 rounded-lg bg-spw-bg-card/50 border border-spw-border/50">
                  <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: power.color }} />
                  <span className="text-sm text-spw-text-secondary leading-relaxed">{cap}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Use Cases */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-spw-text-muted mb-4">Use Cases</h4>
            <div className="space-y-2">
              {power.useCases.map((uc, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-lg hover:bg-spw-bg-card/30 transition-colors">
                  <span className="flex-shrink-0 w-6 h-6 rounded-md flex items-center justify-center text-xs font-mono font-bold"
                    style={{ backgroundColor: `${power.color}15`, color: power.color }}>
                    {i + 1}
                  </span>
                  <span className="text-sm text-spw-text-secondary leading-relaxed">{uc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Integration Code */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-spw-text-muted mb-3">Quick Integration</h4>
            <div className="rounded-xl border border-spw-border bg-spw-bg-card/80 overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-2.5 border-b border-spw-border bg-spw-bg-card/50">
                <div className="w-2.5 h-2.5 rounded-full bg-spw-coral/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-spw-warn/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-spw-green/60" />
                <span className="ml-2 text-xs font-mono text-spw-text-muted">agent.ts</span>
              </div>
              <pre className="p-4 overflow-x-auto text-sm font-mono leading-relaxed">
                <code>
                  {power.integration.split('\n').map((line, i) => (
                    <div key={i} className="text-spw-text-secondary">
                      <span className="text-spw-text-muted select-none mr-4">{i + 1}</span>
                      {line.split('.').map((part, j) => {
                        if (j === 0) return <span key={j} style={{ color: power.color }}>{part}</span>;
                        return <span key={j}><span className="text-spw-text-muted">.</span><span className="text-spw-text-primary">{part}</span></span>;
                      })}
                    </div>
                  ))}
                </code>
              </pre>
            </div>
          </div>

          {/* Provider link */}
          <div className="flex items-center justify-between pt-2 pb-2">
            <a
              href={power.providerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-spw-border text-sm text-spw-text-secondary hover:text-spw-text-primary hover:border-spw-border-hover transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              Visit {power.provider}
            </a>
            <button
              onClick={handleClose}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all"
              style={{ backgroundColor: power.color }}
            >
              Got it
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
