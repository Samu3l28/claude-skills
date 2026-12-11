import type { Register, ThemeSetArgs, ThemeMessageRule } from 'claude-code'

import { makeColors } from './make-colors.js'

// Cyberpunk: noite violeta, neon ciano e roxo. Feito só para o modo escuro.
const { theme, problems } = makeColors({
  label: 'Neon Cyberpunk',
  only: 'dark',
  roles: { accent: '#22e6ff', danger: '#ff3d7f', success: '#3dffa8', warning: '#ffc23d', pro: '#b04dff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0a0716',
        'surface-1': '#110c22',
        'surface-2': '#17112e',
        'surface-3': '#1d1538',
        'text-primary': '#efeaff',
        'text-secondary': '#c9bff0',
        'text-muted': '#9d92cc',
      },
    },
  },
})

// Cena de fundo: grade em perspectiva no chão, dois halos neon pulsando devagar
// nos cantos e uma linha de varredura que desce lentamente.
const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#07050f"/><stop offset="0.6" stop-color="#0c0820"/><stop offset="1" stop-color="#120a2a"/>
</linearGradient>
<radialGradient id="hp" cx="0.5" cy="0.5" r="0.5">
<stop offset="0" stop-color="#b04dff" stop-opacity="0.55"/><stop offset="1" stop-color="#b04dff" stop-opacity="0"/>
</radialGradient>
<radialGradient id="hc" cx="0.5" cy="0.5" r="0.5">
<stop offset="0" stop-color="#22e6ff" stop-opacity="0.4"/><stop offset="1" stop-color="#22e6ff" stop-opacity="0"/>
</radialGradient>
<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#0c0820" stop-opacity="1"/><stop offset="0.5" stop-color="#0c0820" stop-opacity="0"/>
</linearGradient>
<linearGradient id="scan" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#22e6ff" stop-opacity="0"/><stop offset="0.5" stop-color="#22e6ff" stop-opacity="0.08"/><stop offset="1" stop-color="#22e6ff" stop-opacity="0"/>
</linearGradient>
</defs>
<style>
.hp{animation:pulse 14s ease-in-out infinite;transform-origin:200px 120px}
.hc{animation:pulse 18s ease-in-out infinite reverse;transform-origin:1420px 880px}
.floor{animation:drift 9s linear infinite}
.scan{animation:sweep 22s linear infinite}
@keyframes pulse{0%,100%{opacity:.7;transform:scale(1)}50%{opacity:1;transform:scale(1.12)}}
@keyframes drift{from{transform:translateY(0)}to{transform:translateY(60px)}}
@keyframes sweep{from{transform:translateY(-200px)}to{transform:translateY(1100px)}}
</style>
<rect width="1600" height="1000" fill="url(#sky)"/>
<ellipse class="hp" cx="200" cy="120" rx="620" ry="420" fill="url(#hp)"/>
<ellipse class="hc" cx="1420" cy="880" rx="640" ry="420" fill="url(#hc)"/>
<svg x="0" y="620" width="1600" height="380" viewBox="0 0 1600 380" preserveAspectRatio="none" overflow="hidden">
<g stroke="#b04dff" stroke-opacity="0.35" stroke-width="1.5" fill="none">
<path d="M800 0L-1600 380M800 0L-1000 380M800 0L-500 380M800 0L0 380M800 0L400 380M800 0L800 380M800 0L1200 380M800 0L1600 380M800 0L2100 380M800 0L2600 380M800 0L3200 380"/>
</g>
<g class="floor" stroke="#22e6ff" stroke-opacity="0.28" stroke-width="1.2">
<path d="M0 -40H1600M0 4H1600M0 40H1600M0 82H1600M0 130H1600M0 190H1600M0 260H1600M0 340H1600M0 430H1600"/>
</g>
<rect width="1600" height="380" fill="url(#fade)"/>
</svg>
<line x1="0" y1="620" x2="1600" y2="620" stroke="#22e6ff" stroke-opacity="0.5" stroke-width="2"/>
<rect class="scan" x="0" y="0" width="1600" height="160" fill="url(#scan)"/>
</svg>`

const bubble: ThemeMessageRule = { radius: 4, padding: 14, borderWidth: 1 }

const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'neon-grid', glass: { blur: 18, tint: '#0a0716', opacity: 0.55 } },
}

const STYLE: ThemeSetArgs['style'] = {
  Heading: { color: '#22e6ff', letterSpacing: 1 },
  UserMessage: {
    ...bubble,
    color: '#efeaff',
    backgroundColor: '#1a0f33',
    borderColor: '#b04dff',
    shadow: { x: 0, y: 0, blur: 16, color: '#b04dff66' },
  },
  AssistantMessage: {
    ...bubble,
    color: '#efeaff',
    backgroundColor: '#0d0c22',
    borderColor: '#22e6ff55',
    shadow: { x: 0, y: 0, blur: 14, color: '#22e6ff33' },
  },
  ToolUse: { color: '#7ff3ff', fontFamily: ['mono'], backgroundColor: '#0e0a20', borderColor: '#22e6ff44', borderWidth: 1, radius: 4, paddingX: 8 },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) $.ui.toast(unpainted)

    let set
    try {
      set = await $.theme.set({ ...LOOK, style: STYLE })
    } catch (error) {
      $.ui.log(String(error))
      set = await $.theme.set(LOOK)
    }
    if (!set.isDrawn) $.ui.status(set.reason)

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') return next(e)
    const { Svg } = $.ui.resolve(e)
    return <Svg source={SCENE} alt="Grade neon roxa e ciana sob um céu violeta" />
  })
}
