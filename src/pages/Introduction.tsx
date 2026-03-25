import { Link } from 'react-router-dom';
import { Palette, Layers, Zap, Smartphone } from 'lucide-react';

const features = [
  {
    icon: Palette,
    title: 'Yongha Design System',
    description: 'Premium Dark & Cyan aesthetic with Obsidian Glass panels and Electric Cyan accents.',
  },
  {
    icon: Layers,
    title: 'Glassmorphism UI',
    description: 'Apple-inspired frosted glass components with backdrop-filter blur and subtle edges.',
  },
  {
    icon: Zap,
    title: 'TypeScript First',
    description: 'Full type safety with TypeScript-first component architecture and strict mode.',
  },
  {
    icon: Smartphone,
    title: 'Responsive & Adaptive',
    description: 'Mobile-first responsive layouts with 8px-grid spacing on every screen size.',
  },
];

const versions = [
  {
    name: 'LUMINAIRE Prototype',
    tag: 'purple / zinc-black',
    cardBg: '#111113',
    nestedBg: '#18181B',
    headerBg: '#1C1C1F',
    accent: '#818CF8',
    accentSoft: 'rgba(129,140,248,0.10)',
    accentBorder: 'rgba(129,140,248,0.20)',
    textPrimary: '#FAFAFA',
    textSecondary: '#A1A1AA',
    textTertiary: '#71717A',
    border: 'rgba(255,255,255,0.08)',
    radius: '12px',
    shadow: 'none',
  },
  {
    name: 'v1.3 Original',
    tag: '#0d1424 / cyan glow',
    cardBg: '#0d1424',
    nestedBg: '#0d1424',
    headerBg: '#1e293b',
    accent: '#06b6d4',
    accentSoft: 'rgba(6,182,212,0.10)',
    accentBorder: 'rgba(6,182,212,0.30)',
    textPrimary: '#e5e7eb',
    textSecondary: '#9ca3af',
    textTertiary: '#6b7280',
    border: 'rgba(255,255,255,0.06)',
    radius: '16px',
    shadow: '0 2px 12px rgba(0,0,0,0.4), 0 0 20px rgba(6,182,212,0.06)',
  },
  {
    name: 'v2.0 Deep Obsidian',
    tag: '#020617 / dimmed text / razor borders',
    cardBg: '#020617',
    nestedBg: '#0f172a',
    headerBg: '#1e293b',
    accent: '#06b6d4',
    accentSoft: 'rgba(6,182,212,0.06)',
    accentBorder: 'rgba(6,182,212,0.20)',
    textPrimary: '#c8d1dc',
    textSecondary: '#6e7f91',
    textTertiary: '#455465',
    border: 'rgba(255,255,255,0.04)',
    radius: '16px',
    shadow: '0 2px 12px rgba(0,0,0,0.5)',
  },
  {
    name: 'Current Abyss',
    tag: '#020617 / bright text / glass effects',
    cardBg: '#020617',
    nestedBg: '#0a1020',
    headerBg: '#141e33',
    accent: '#06b6d4',
    accentSoft: 'rgba(6,182,212,0.10)',
    accentBorder: 'rgba(6,182,212,0.30)',
    textPrimary: '#e5e7eb',
    textSecondary: '#9ca3af',
    textTertiary: '#6b7280',
    border: 'rgba(255,255,255,0.06)',
    radius: '16px',
    shadow: '0 2px 12px rgba(0,0,0,0.4), 0 0 20px rgba(6,182,212,0.06)',
  },
];

export function Introduction() {
  return (
    <div className="max-w-4xl animate-fade-in">
      {/* Hero */}
      <div className="mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-[13px] font-medium mb-6 border border-brand-primary/20">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-primary animate-carry-pulse" />
          v2.0 — Yongha Design System
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-text-primary tracking-tight leading-[1.1] mb-5">
          Build premium interfaces
          <br />
          <span className="bg-gradient-to-r from-cyan-400 to-cyan-600 bg-clip-text text-transparent">
            with ComponentHub
          </span>
        </h1>
        <p className="text-lg text-text-secondary leading-relaxed max-w-2xl">
          A modern UI component library powered by the Yongha Brand Design System — Deep Space Navy backgrounds, Obsidian Glass panels, and Electric Cyan accents.
        </p>
      </div>

      {/* Feature Grid */}
      <div className="grid gap-4 md:grid-cols-2 mb-16">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="group p-6 rounded-2xl border border-border-primary transition-all duration-300 hover:border-border-hover hover:shadow-glow glass-card glass-sweep"
          >
            <div className="w-10 h-10 rounded-xl bg-brand-primary/10 flex items-center justify-center mb-4 group-hover:bg-brand-primary/15 group-hover:shadow-glow transition-all">
              <feature.icon className="w-5 h-5 text-brand-primary" />
            </div>
            <h3 className="text-[15px] font-semibold text-text-primary mb-1.5">
              {feature.title}
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>

      {/* Version Gallery — All design versions side by side */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-text-primary tracking-tight mb-2">
          Version Gallery
        </h2>
        <p className="text-sm text-text-secondary mb-8">
          Every version we've explored — color, card shape, text brightness, border weight, and accent style.
        </p>

        <div className="grid gap-5 md:grid-cols-2">
          {versions.map((v) => (
            <div key={v.name} className="rounded-2xl border border-border-primary overflow-hidden">
              {/* Version label */}
              <div className="px-5 py-3 border-b border-border-primary flex items-center justify-between" style={{ background: v.headerBg }}>
                <div>
                  <h3 className="text-[13px] font-semibold tracking-wide" style={{ color: v.textPrimary }}>{v.name}</h3>
                  <p className="text-[10px] mt-0.5 font-mono" style={{ color: v.textTertiary }}>{v.tag}</p>
                </div>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-mono" style={{ color: v.accent, background: v.accentSoft, border: `1px solid ${v.accentBorder}` }}>
                  {v.cardBg}
                </span>
              </div>

              {/* Rendered card preview on black void */}
              <div style={{ background: '#000000' }} className="p-6">
                {/* Simulated card */}
                <div
                  style={{
                    background: v.cardBg,
                    borderRadius: v.radius,
                    border: `1px solid ${v.border}`,
                    padding: v.radius === '12px' ? '20px' : '24px',
                    boxShadow: v.shadow,
                  }}
                >
                  {/* Icon */}
                  <div
                    className="flex items-center justify-center mb-4"
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: v.radius === '12px' ? '8px' : '12px',
                      background: v.accentSoft,
                    }}
                  >
                    <Zap className="w-5 h-5" style={{ color: v.accent }} />
                  </div>

                  {/* Title */}
                  <h4 className="text-[15px] font-semibold mb-1.5" style={{ color: v.textPrimary }}>
                    Card Title
                  </h4>

                  {/* Description */}
                  <p className="text-sm leading-relaxed mb-4" style={{ color: v.textSecondary }}>
                    This is how body text looks in this version.
                  </p>

                  {/* Nested element */}
                  <div
                    style={{
                      background: v.nestedBg,
                      borderRadius: v.radius === '12px' ? '8px' : '12px',
                      border: `1px solid ${v.border}`,
                      padding: '12px',
                    }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-medium" style={{ color: v.textTertiary }}>Nested content</span>
                      <span className="text-[10px] font-mono" style={{ color: v.accent }}>Status</span>
                    </div>
                    <div className="flex gap-2">
                      <div style={{ height: '6px', width: '64px', borderRadius: '3px', background: v.accent }} />
                      <div style={{ height: '6px', width: '32px', borderRadius: '3px', background: v.border }} />
                    </div>
                  </div>

                  {/* Button row */}
                  <div className="flex gap-2 mt-4">
                    <div
                      className="text-[12px] font-medium text-white flex items-center justify-center"
                      style={{
                        background: v.accent,
                        borderRadius: v.radius === '12px' ? '8px' : '12px',
                        padding: '6px 16px',
                      }}
                    >
                      Primary
                    </div>
                    <div
                      className="text-[12px] font-medium flex items-center justify-center"
                      style={{
                        background: 'transparent',
                        border: `1px solid ${v.border}`,
                        borderRadius: v.radius === '12px' ? '8px' : '12px',
                        padding: '6px 16px',
                        color: v.textSecondary,
                      }}
                    >
                      Secondary
                    </div>
                  </div>
                </div>

                {/* Specs */}
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                  <span className="text-[10px] font-mono" style={{ color: v.textTertiary }}>radius: {v.radius}</span>
                  <span className="text-[10px] font-mono" style={{ color: v.textTertiary }}>border: {v.border.includes('0.04') ? '0.04' : v.border.includes('0.06') ? '0.06' : '0.08'}</span>
                  <span className="text-[10px] font-mono" style={{ color: v.textTertiary }}>text: {v.textPrimary}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Palette Comparison — 3 Obsidian Navy Variations */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-text-primary tracking-tight mb-2">
          Obsidian Navy Palette Comparison
        </h2>
        <p className="text-sm text-text-secondary mb-8">
          Three layering approaches from L0 (page void) to L3 (header accents). Pick the one that feels right.
        </p>

        <div className="grid gap-5 md:grid-cols-3">
          {/* Variation A: Abyss (Darker) */}
          <div className="rounded-2xl border border-border-primary overflow-hidden">
            <div className="px-5 py-3 border-b border-border-primary" style={{ background: '#1a2640' }}>
              <h3 className="text-[13px] font-semibold text-text-primary tracking-wide">A. Abyss</h3>
              <p className="text-[11px] text-text-tertiary mt-0.5">Darker — near-void navy</p>
            </div>
            <div style={{ background: '#000000' }} className="p-4 space-y-2">
              {[
                { label: 'L0 — Void', color: '#000000' },
                { label: 'L1 — Container', color: '#020617' },
                { label: 'L2 — Nested', color: '#0a1020' },
                { label: 'L3 — Header', color: '#141e33' },
              ].map((layer) => (
                <div key={layer.label} className="flex items-center gap-3">
                  <div
                    className="w-full h-12 rounded-lg border border-white/[0.06] flex items-end p-2"
                    style={{ background: layer.color }}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-[11px] text-gray-400 font-medium">{layer.label}</span>
                      <span className="text-[10px] font-mono text-gray-500">{layer.color}</span>
                    </div>
                  </div>
                </div>
              ))}
              {/* Mini card preview */}
              <div className="mt-3 rounded-xl p-4 border border-white/[0.06]" style={{ background: '#020617' }}>
                <div className="rounded-lg px-3 py-2 mb-2 border-b border-white/[0.04]" style={{ background: '#141e33' }}>
                  <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Header</span>
                </div>
                <div className="rounded-lg p-3 border border-white/[0.08]" style={{ background: '#0a1020' }}>
                  <span className="text-[11px] text-gray-400">Nested content</span>
                  <div className="mt-2 h-1.5 w-16 rounded-full" style={{ background: '#06b6d4' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Variation B: Obsidian (Medium) */}
          <div className="rounded-2xl border border-border-primary overflow-hidden">
            <div className="px-5 py-3 border-b border-border-primary" style={{ background: '#1e2d48' }}>
              <h3 className="text-[13px] font-semibold text-text-primary tracking-wide">B. Obsidian</h3>
              <p className="text-[11px] text-text-tertiary mt-0.5">Medium — balanced navy</p>
            </div>
            <div style={{ background: '#000000' }} className="p-4 space-y-2">
              {[
                { label: 'L0 — Void', color: '#000000' },
                { label: 'L1 — Container', color: '#0a1628' },
                { label: 'L2 — Nested', color: '#111f38' },
                { label: 'L3 — Header', color: '#1a2844' },
              ].map((layer) => (
                <div key={layer.label} className="flex items-center gap-3">
                  <div
                    className="w-full h-12 rounded-lg border border-white/[0.06] flex items-end p-2"
                    style={{ background: layer.color }}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-[11px] text-gray-400 font-medium">{layer.label}</span>
                      <span className="text-[10px] font-mono text-gray-500">{layer.color}</span>
                    </div>
                  </div>
                </div>
              ))}
              {/* Mini card preview */}
              <div className="mt-3 rounded-xl p-4 border border-white/[0.06]" style={{ background: '#0a1628' }}>
                <div className="rounded-lg px-3 py-2 mb-2 border-b border-white/[0.04]" style={{ background: '#1a2844' }}>
                  <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Header</span>
                </div>
                <div className="rounded-lg p-3 border border-white/[0.08]" style={{ background: '#111f38' }}>
                  <span className="text-[11px] text-gray-400">Nested content</span>
                  <div className="mt-2 h-1.5 w-16 rounded-full" style={{ background: '#06b6d4' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Variation C: Slate (Slate-toned) */}
          <div className="rounded-2xl border border-border-primary overflow-hidden">
            <div className="px-5 py-3 border-b border-border-primary" style={{ background: '#222c38' }}>
              <h3 className="text-[13px] font-semibold text-text-primary tracking-wide">C. Slate</h3>
              <p className="text-[11px] text-text-tertiary mt-0.5">Slate-toned — cool graphite</p>
            </div>
            <div style={{ background: '#000000' }} className="p-4 space-y-2">
              {[
                { label: 'L0 — Void', color: '#000000' },
                { label: 'L1 — Container', color: '#0c1220' },
                { label: 'L2 — Nested', color: '#161d2b' },
                { label: 'L3 — Header', color: '#212935' },
              ].map((layer) => (
                <div key={layer.label} className="flex items-center gap-3">
                  <div
                    className="w-full h-12 rounded-lg border border-white/[0.06] flex items-end p-2"
                    style={{ background: layer.color }}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-[11px] text-gray-400 font-medium">{layer.label}</span>
                      <span className="text-[10px] font-mono text-gray-500">{layer.color}</span>
                    </div>
                  </div>
                </div>
              ))}
              {/* Mini card preview */}
              <div className="mt-3 rounded-xl p-4 border border-white/[0.06]" style={{ background: '#0c1220' }}>
                <div className="rounded-lg px-3 py-2 mb-2 border-b border-white/[0.04]" style={{ background: '#212935' }}>
                  <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Header</span>
                </div>
                <div className="rounded-lg p-3 border border-white/[0.08]" style={{ background: '#161d2b' }}>
                  <span className="text-[11px] text-gray-400">Nested content</span>
                  <div className="mt-2 h-1.5 w-16 rounded-full" style={{ background: '#06b6d4' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="p-8 rounded-2xl border border-brand-primary/15 glass-card">
        <h3 className="text-xl font-semibold text-text-primary mb-2">
          Ready to get started?
        </h3>
        <p className="text-sm text-text-secondary mb-6">
          Explore the sidebar to browse live previews and code examples for every component.
        </p>
        <div className="flex gap-3">
          <Link
            to="/components/button"
            className="inline-flex items-center px-5 py-2.5 rounded-xl bg-brand-primary text-white text-sm font-medium hover:bg-brand-primary-hover transition-all duration-200 shadow-sm hover:shadow-cyan active:scale-[0.98]"
          >
            Browse Components
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-5 py-2.5 rounded-xl border border-border-primary text-text-primary text-sm font-medium hover:bg-bg-hover hover:border-border-hover transition-all duration-200 glass-card"
          >
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
