import { useEffect, useState, type ReactNode } from 'react'
import { Github, Linkedin, Mail, FileText, Moon, Sun, Menu, X, ArrowUpRight, Plus } from 'lucide-react'
import { links, roles, nav, stages, flagships, agenticSteps, work, questions, experience, skills, type Flagship } from './data'

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function useTheme() {
  const [t, setT] = useState<'light' | 'dark'>(() => {
    try { const s = localStorage.getItem('theme'); if (s === 'dark' || s === 'light') return s } catch { /* storage blocked */ }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  useEffect(() => {
    document.documentElement.dataset.theme = t
    try { localStorage.setItem('theme', t) } catch { /* ignore */ }
  }, [t])
  return [t, () => setT(x => (x === 'dark' ? 'light' : 'dark'))] as const
}

function Header() {
  const [theme, toggle] = useTheme()
  const [open, setOpen] = useState(false)
  const [p, setP] = useState(0)
  useEffect(() => {
    const f = () => setP(window.scrollY / Math.max(1, document.body.scrollHeight - innerHeight))
    f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f)
  }, [])
  return (
    <header className="sticky top-0 z-40" style={{ background: 'color-mix(in srgb, var(--bg) 90%, transparent)', backdropFilter: 'blur(8px)', borderBottom: '1px solid var(--line)' }}>
      <div className="wrap flex items-center justify-between h-14">
        <a href="#top" className="serif text-xl" aria-label="Venkata Krishnan, home">Venkata Krishnan</a>
        <nav aria-label="Primary" className="hidden lg:flex gap-6 text-sm">
          {nav.map(([id, l]) => <a key={id} href={`#${id}`} className="mute hover:text-[var(--ink)]">{l}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <a className="btn primary hidden sm:inline-flex" href={links.resume}><FileText size={15} />Resume</a>
          <button className="btn" onClick={toggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>{theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}</button>
          <button className="btn lg:hidden" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-controls="mobile-nav" aria-label="Menu">{open ? <X size={15} /> : <Menu size={15} />}</button>
        </div>
      </div>
      <div style={{ height: 2, width: `${p * 100}%`, background: 'var(--fill)' }} aria-hidden />
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="lg:hidden wrap pb-4 grid gap-1" style={{ borderTop: '1px solid var(--line)' }}>
          {nav.map(([id, l]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="py-2 serif text-2xl">{l}</a>)}
          <a href={links.resume} className="py-2 serif text-2xl" style={{ color: 'var(--acc)' }}>Resume</a>
        </nav>
      )}
    </header>
  )
}

function Hero() {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduced()) return
    const id = setInterval(() => setI(x => (x + 1) % roles.length), 2600)
    return () => clearInterval(id)
  }, [])
  const chain = ['Prediction', 'Evidence', 'Evaluation', 'Reliability', 'Decision']
  return (
    <div id="top" className="relative overflow-hidden">
      <div className="grid-bg absolute inset-0" aria-hidden />
      <div className="wrap relative pt-20 pb-24 md:pt-28">
        <p className="mono status fadeup"><span className="dot" aria-hidden />Open to AI/ML · Data science · AI engineering roles</p>
        <h1 className="fadeup mt-6 text-5xl md:text-7xl max-w-4xl" style={{ animationDelay: '.08s' }}>Building AI systems that know when to be trusted.</h1>
        <p className="mt-6 text-lg" style={{ animationDelay: '.16s' }}>
          <span className="mute">Hi, I’m Venkata. </span>
          <span aria-live="off" key={i} className="fadeup serif text-2xl" style={{ color: 'var(--acc)' }}>{roles[i]}</span>
        </p>
        <p className="fadeup mt-6 max-w-2xl mute text-lg" style={{ animationDelay: '.24s' }}>
          I’m a Computer Science graduate from VIT Vellore building machine learning systems across computer vision, NLP and data science. I care most about what happens after the prediction: evaluation, failure analysis, and getting the thing into software people can use.
        </p>
        <div className="fadeup mt-8 flex flex-wrap gap-3" style={{ animationDelay: '.32s' }}>
          <a className="btn primary" href="#projects">View projects</a>
          <a className="btn" href={links.resume}><FileText size={15} />Resume</a>
          <a className="btn" href={links.github}><Github size={15} />GitHub</a>
          <a className="btn" href={links.linkedin}><Linkedin size={15} />LinkedIn</a>
          <a className="btn" href="#contact"><Mail size={15} />Contact</a>
        </div>
        <ol className="mono mt-14 flex flex-wrap items-center gap-x-3 gap-y-1" aria-label="How I think about every system">
          {chain.map((c, k) => <li key={c} className="flex items-center gap-3">{c}{k < chain.length - 1 && <span aria-hidden style={{ color: 'var(--fill)' }}>→</span>}</li>)}
        </ol>
      </div>
    </div>
  )
}

const Sec = ({ id, title, lead, children }: { id: string; title: string; lead?: string; children: ReactNode }) => (
  <section id={id}><div className="wrap">
    <h2 className="max-w-3xl">{title}</h2>
    {lead && <p className="mute mt-4 max-w-2xl text-lg">{lead}</p>}
    <div className="mt-10">{children}</div>
  </div></section>
)

function About() {
  return (
    <Sec id="about" title="I like taking an idea all the way to a working system.">
      <div className="grid md:grid-cols-5 gap-10">
        <div className="md:col-span-3 space-y-5 text-lg">
          <p>My favourite projects follow one path: a problem, the data behind it, a model, an honest evaluation, then a system someone else can run. I’d rather ship that than a notebook with a good score.</p>
          <p>So far that has meant computer vision, NLP, data analysis and backend engineering, including a payroll platform that real staff used. My Information Security specialization gave me a habit I still rely on: asking how a system behaves when it fails, and designing for that from the start.</p>
          <p className="mute">B.Tech Computer Science &amp; Engineering, Vellore Institute of Technology, 2022–2026 · CGPA 8.6/10</p>
        </div>
        <div className="md:col-span-2 mono space-y-3 panel p-5 self-start" aria-label="How my projects connect">
          <div>Computer science foundation</div><div>↓ software engineering</div><div>↓ data analysis</div><div>↓ ML: vision + NLP</div>
          <div>↓ evaluation and reliability</div><div style={{ color: 'var(--acc)' }}>↓ AI engineering</div>
        </div>
      </div>
    </Sec>
  )
}

function Method() {
  const [a, setA] = useState(4)
  return (
    <Sec id="method" title="How I build" lead="Evaluation is a stage of its own, and the last stage isn’t the model.">
      <div className="grid md:grid-cols-2 gap-8">
        <ol className="grid gap-1">
          {stages.map(([t], k) => (
            <li key={t}><button className="stage" aria-pressed={a === k} onMouseEnter={() => setA(k)} onFocus={() => setA(k)} onClick={() => setA(k)}>
              <span className="mono mr-3">{String(k + 1).padStart(2, '0')}</span>{t}
            </button></li>
          ))}
        </ol>
        <div className="panel p-6 self-start md:sticky md:top-24" aria-live="polite">
          <p className="mono">Stage {a + 1} of {stages.length}</p>
          <h3 className="text-3xl mt-2">{stages[a][0]}</h3>
          <p className="mt-3 mute text-lg">{stages[a][1]}</p>
        </div>
      </div>
    </Sec>
  )
}

/* ---------- Flagship visuals (abstract, no fabricated screenshots) ---------- */
function NeuroVisual() {
  return (
    <svg viewBox="0 0 360 220" role="img" aria-label="Diagram: an MRI slice with a highlighted region, three classifiers fused into one reliability score" className="w-full">
      <g stroke="var(--line)" strokeWidth="1">{[0, 1, 2, 3, 4, 5].map(i => <path key={i} d={`M${i * 36} 0V220M0 ${i * 36}H216`} />)}</g>
      <ellipse cx="108" cy="110" rx="82" ry="94" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
      <path d="M108 30V190M60 110H156" stroke="var(--line)" />
      <path d="M118 78c14-6 28 6 24 22s-18 22-30 14-8-30 6-36z" fill="var(--fill)" opacity=".55" stroke="var(--fill)" strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="146" y="70" className="mono" fill="var(--mute)" fontSize="9">segmentation</text>
      {['EfficientNetV2-S', 'MobileNetV3', 'ConvNeXt-T'].map((n, i) => (
        <g key={n}><rect x="236" y={26 + i * 40} width="112" height="26" rx="3" fill="none" stroke="var(--line)" /><text x="244" y={43 + i * 40} fill="var(--ink)" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">{n}</text>
          <path d={`M236 ${39 + i * 40}H224V110H210`} fill="none" stroke="var(--line)" /></g>
      ))}
      <rect x="236" y="154" width="112" height="40" rx="3" fill="none" stroke="var(--fill)" strokeWidth="1.5" />
      <text x="244" y="171" fill="var(--ink)" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">fusion → DRI</text>
      <text x="244" y="185" fill="var(--mute)" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">reliability index</text>
    </svg>
  )
}

function Sentinel() {
  const [c, setC] = useState(92), [d, setD] = useState(75), [x, setX] = useState(70)
  // Toy formula for illustration only, not SentinelML's real scoring.
  const rel = Math.round(Math.min(100, Math.max(0, 0.25 * c + 0.4 * (100 - d) + 0.35 * (100 - x))))
  const [dec, col] = rel >= 70 ? ['TRUST', 'var(--ok)'] : rel >= 50 ? ['CAUTION', 'var(--warn)'] : ['REVIEW', 'var(--acc)']
  const why = [d > 50 && 'High model disagreement', x > 50 && 'Distribution drift', c < 60 && 'Low model confidence'].filter(Boolean) as string[]
  const reasons = why.length ? why : ['Within training distribution', 'Low model disagreement', 'Confidence agrees with reliability']
  const S = ({ l, v, set }: { l: string; v: number; set: (n: number) => void }) => (
    <label className="block text-sm"><span className="flex justify-between"><span>{l}</span><span className="mono">{v}</span></span>
      <input type="range" min={0} max={100} value={v} onChange={e => set(+e.target.value)} /></label>
  )
  return (
    <div className="panel p-5 grid sm:grid-cols-2 gap-6" aria-label="Interactive reliability simulator">
      <div className="space-y-4">
        <p className="mono">Simulated inputs · illustrative only</p>
        <S l="Model confidence" v={c} set={setC} /><S l="Model disagreement" v={d} set={setD} /><S l="Drift from training data" v={x} set={setX} />
      </div>
      <div aria-live="polite">
        <p className="mono">Prediction: customer will churn</p>
        <p className="mt-3 text-sm flex justify-between"><span>Confidence</span><span className="mono">{c}%</span></p>
        <div className="meter"><i style={{ width: `${c}%`, background: 'var(--mute)' }} /></div>
        <p className="mt-3 text-sm flex justify-between"><span>Reliability</span><span className="mono">{rel}%</span></p>
        <div className="meter"><i style={{ width: `${rel}%`, background: col }} /></div>
        <p className="mt-4 serif text-4xl" style={{ color: col }}>{dec}</p>
        <ul className="mt-2 text-sm mute">{reasons.map(r => <li key={r}>· {r}</li>)}</ul>
      </div>
    </div>
  )
}

function AgenticVisual() {
  return (
    <div className="panel p-5">
      <p className="mono mb-3">“Why did European sales decline in Q3?”</p>
      <ol className="flex flex-wrap gap-2" aria-label="Investigation pipeline">
        {agenticSteps.map((s, k) => (
          <li key={s} className="mono flex items-center gap-2 border px-2 py-1 rounded-sm" style={{ borderColor: ['Generate SQL', 'Statistics', 'Chart'].includes(s) ? 'var(--fill)' : 'var(--line)' }}>
            {s}{k < agenticSteps.length - 1 && <span aria-hidden>→</span>}
          </li>
        ))}
      </ol>
      <p className="mono mt-4">LLM plans · tools compute · critic checks · report cites evidence</p>
    </div>
  )
}

function Flagship({ f, visual }: { f: Flagship; visual: ReactNode }) {
  const btns: [string, string | undefined][] = [['GitHub', f.repo], ['Case study', f.caseStudy], ['Demo', f.demo]]
  return (
    <article className="grid md:grid-cols-2 gap-10 py-12" style={{ borderTop: '1px solid var(--line)' }} aria-labelledby={f.id}>
      <div>
        <p className="mono" style={f.building ? { color: 'var(--acc)' } : undefined}>{f.building ? '● ' : ''}{f.status}</p>
        <h3 id={f.id} className="text-4xl md:text-5xl mt-3">{f.title}</h3>
        <p className="serif text-2xl mute mt-1">{f.subtitle}</p>
        <p className="mt-5">{f.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">{f.tags.map(t => <span key={t} className="tag">{t}</span>)}</div>
        <p className="mt-6 text-sm"><span className="mono">Why I built it </span><br />{f.why}</p>
        <p className="mt-4 text-sm"><span className="mono">{f.footLabel} </span><br />{f.foot}</p>
        <p className="mt-5 mono leading-7">{f.stack.join(' · ')}</p>
        <div className="mt-5 flex gap-3 flex-wrap">
          {btns.filter(([, u]) => u).map(([l, u]) => <a key={l} className="btn" href={u}>{l}<ArrowUpRight size={14} /></a>)}
          {!f.repo && <a className="btn" href={links.github}><Github size={14} />GitHub profile</a>}
        </div>
      </div>
      <div className="self-center">{visual}</div>
    </article>
  )
}

function Projects() {
  const v: Record<string, ReactNode> = { neuroscan: <NeuroVisual />, sentinelml: <Sentinel />, agentic: <AgenticVisual /> }
  return (
    <Sec id="projects" title="Three projects, one question." lead="Each one asks how far an AI system can be trusted, and what it takes to find out.">
      {flagships.map(f => <Flagship key={f.id} f={f} visual={v[f.id]} />)}
      <h3 className="text-3xl mt-16 mb-6">Other work</h3>
      <div className="grid md:grid-cols-2 gap-5">
        {work.map(w => (
          <article key={w.title} className="panel p-5">
            <p className="mono">{w.kind}</p>
            <h4 className="serif text-2xl mt-1">{w.title}</h4>
            <p className="mt-2 text-sm mute">{w.body}</p>
            <p className="mono mt-3">{w.stack}</p>
          </article>
        ))}
      </div>
    </Sec>
  )
}

function Questions() {
  return (
    <Sec id="questions" title="Questions I’m exploring" lead="Not papers, just the questions my projects keep running into.">
      <div style={{ borderTop: '1px solid var(--line)' }}>
        {questions.map(q => (
          <details key={q.q} className="py-5" style={{ borderBottom: '1px solid var(--line)' }}>
            <summary className="flex items-start justify-between gap-4">
              <span><span className="serif text-2xl md:text-3xl">{q.q}</span><span className="block mono mt-2">{q.tags.join(' · ')}</span></span>
              <Plus className="plus shrink-0 mt-2" size={22} aria-hidden />
            </summary>
            <p className="mt-4 max-w-2xl mute text-lg">{q.a}</p>
          </details>
        ))}
      </div>
    </Sec>
  )
}

function Experience() {
  return (
    <Sec id="experience" title="Experience" lead="Software I shipped to real users, and the data work that pointed me toward ML.">
      <div className="grid gap-10">
        {experience.map(e => (
          <article key={e.org} className="grid md:grid-cols-4 gap-4">
            <p className="mono">{e.when}<br />{e.place}</p>
            <div className="md:col-span-3">
              <h3 className="serif text-2xl">{e.role}</h3><p className="mute">{e.org}</p>
              <ul className="mt-3 space-y-2 list-disc pl-5">{e.points.map(p => <li key={p}>{p}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
    </Sec>
  )
}

function Skills() {
  return (
    <Sec id="skills" title="Skills, grouped by what I use them for">
      <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
        {skills.map(([g, items]) => (
          <div key={g}><h3 className="serif text-2xl">{g}</h3><p className="mt-2 mute">{items.join(' · ')}</p></div>
        ))}
      </div>
    </Sec>
  )
}

function Contact() {
  return (
    <Sec id="contact" title="Let’s build something worth measuring.">
      <p className="max-w-xl text-lg mute">I’m looking for work in AI engineering, machine learning and data science. If you’re building systems where being wrong matters, I’d like to talk.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a className="btn primary" href={`mailto:${links.email}`}><Mail size={15} />{links.email}</a>
        <a className="btn" href={links.linkedin}><Linkedin size={15} />LinkedIn</a>
        <a className="btn" href={links.github}><Github size={15} />GitHub</a>
      </div>
    </Sec>
  )
}

export default function App() {
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:absolute focus:p-3">Skip to content</a>
      <Header />
      <main><Hero /><About /><Method /><Projects /><Questions /><Experience /><Skills /><Contact /></main>
      <footer className="wrap py-8 mono" style={{ borderTop: '1px solid var(--line)' }}>© {new Date().getFullYear()} Venkata Krishnan</footer>
    </>
  )
}
