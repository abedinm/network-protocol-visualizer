import { useMemo, useState } from 'react'
import {
  CheckCircle2,
  Moon,
  Network,
  Play,
  RefreshCcw,
  Router,
  Server,
  Sun,
  Workflow,
  XCircle,
} from 'lucide-react'
import { protocols } from './protocols.js'
import './App.css'

function App() {
  const [topic, setTopic] = useState('tcp')
  const [activeStep, setActiveStep] = useState(0)
  const [quizChoice, setQuizChoice] = useState(null)
  const [theme, setTheme] = useState('dark')
  const protocol = protocols[topic]

  const correct = quizChoice === protocol.quiz.answer

  const packetLabel = useMemo(() => protocol.steps[activeStep]?.[0] || '', [protocol.steps, activeStep])

  const nextStep = () => {
    setActiveStep((step) => (step + 1) % protocol.steps.length)
  }

  const switchTopic = (id) => {
    setTopic(id)
    setActiveStep(0)
    setQuizChoice(null)
  }

  return (
    <main className={`app ${theme}`}>
      <header className="topbar">
        <div className="brand">
          <span><Network size={23} /></span>
          <div>
            <strong>Network Protocol Visualizer</strong>
            <small>Animated networking exam helper</small>
          </div>
        </div>
        <button className="theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          {theme === 'dark' ? 'Light' : 'Dark'} mode
        </button>
      </header>

      <section className="hero">
        <div>
          <span className="eyebrow"><Workflow size={16} /> Animated protocol lab</span>
          <h1>See packets move. Learn each networking step simply.</h1>
          <p>
            Select TCP, DNS, HTTP, OSPF, EIGRP, ARP, or DHCP. Watch the animated diagram,
            read simple steps, memorize the exam answer, then test yourself.
          </p>
        </div>
        <div className="hero-card">
          <span><Router size={18} /> Router protocols</span>
          <span><Server size={18} /> Client-server flows</span>
          <span><CheckCircle2 size={18} /> Quiz included</span>
        </div>
      </section>

      <section className="workspace">
        <aside className="topics-panel">
          <h2>Choose topic</h2>
          <div className="topic-grid">
            {Object.entries(protocols).map(([id, item]) => (
              <button className={topic === id ? 'active' : ''} key={id} aria-pressed={topic === id} onClick={() => switchTopic(id)}>
                {item.label}
              </button>
            ))}
          </div>
        </aside>

        <section className="visual-panel">
          <div className="panel-head">
            <div>
              <span className="kicker">{protocol.label}</span>
              <h2 aria-live="polite">{protocol.steps[activeStep][0]}</h2>
            </div>
            <div className="diagram-actions">
              <button onClick={nextStep}><Play size={16} /> Next step</button>
              <button onClick={() => setActiveStep(0)}><RefreshCcw size={16} /> Reset</button>
            </div>
          </div>
          <ProtocolSvg protocol={protocol} activeStep={activeStep} packetLabel={packetLabel} />
        </section>

        <section className="steps-panel">
          <h2>Simple steps</h2>
          <div className="step-list">
            {protocol.steps.map(([label, text], index) => (
              <button className={activeStep === index ? 'active' : ''} key={label} aria-pressed={activeStep === index} onClick={() => setActiveStep(index)}>
                <span>{index + 1}</span>
                <div>
                  <strong>{label}</strong>
                  <p>{text}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="exam-panel">
          <h2>Exam-style answer</h2>
          <p>{protocol.exam}</p>
        </section>

        <section className="quiz-panel">
          <h2>Quick quiz</h2>
          <p>{protocol.quiz.question}</p>
          <div className="quiz-options">
            {protocol.quiz.options.map((option, index) => (
              <button
                className={`${quizChoice === index ? 'selected' : ''} ${quizChoice !== null && index === protocol.quiz.answer ? 'correct' : ''}`}
                key={option}
                aria-pressed={quizChoice === index}
                onClick={() => setQuizChoice(index)}
              >
                {option}
              </button>
            ))}
          </div>
          {/* The live region must exist before its text changes, or screen
              readers will not announce the result. */}
          <div role="status">
            {quizChoice !== null && (
              <div className={`feedback ${correct ? 'good' : 'bad'}`}>
                {correct ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
                {correct ? 'Correct. Nice packet brain.' : 'Not quite. Review the animated steps, then try again.'}
              </div>
            )}
          </div>
        </section>
      </section>
    </main>
  )
}

function ProtocolSvg({ protocol, activeStep, packetLabel }) {
  const isRouting = protocol.mode === 'routing'
  const isDns = protocol.mode === 'dns'
  // Each step names where its packet goes: 'forward' (left to right),
  // 'backward' (right to left), or 'client' / 'server' for work done on one
  // device, where the packet waits at that end instead of crossing the link.
  const direction = protocol.steps[activeStep]?.[2] || 'forward'
  const packetClass = `packet ${direction}`

  if (isRouting) {
    return (
      <svg className="network-svg routing-svg" viewBox="0 0 900 420" role="img" aria-label={`${protocol.label} router diagram`}>
        <defs>
          <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L7,3 z" />
          </marker>
        </defs>
        <line x1="220" y1="210" x2="450" y2="90" className="link" />
        <line x1="450" y1="90" x2="680" y2="210" className="link" />
        <line x1="220" y1="210" x2="680" y2="210" className="link" />
        <line x1="450" y1="90" x2="450" y2="320" className="link faint" />
        <Device x="170" y="165" label="Router A" router />
        <Device x="400" y="45" label="Router B" router />
        <Device x="630" y="165" label="Router C" router />
        <Device x="400" y="275" label="Network" />
        <circle className={`routing-pulse step-${activeStep}`} cx="220" cy="210" r="10" />
        <text x="450" y="390" className="packet-label">{packetLabel}</text>
      </svg>
    )
  }

  return (
    <svg className="network-svg" viewBox="0 0 900 420" role="img" aria-label={`${protocol.label} client-server diagram`}>
      <defs>
        <marker id="arrow2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L7,3 z" />
        </marker>
      </defs>
      <Device x="90" y="145" label={protocol.nodes[0]} />
      {isDns && <Device x="365" y="145" label={protocol.nodes[1]} />}
      <Device x={isDns ? 640 : 640} y="145" label={isDns ? protocol.nodes[2] : protocol.nodes[1]} server />
      <line x1="230" y1="210" x2={isDns ? 365 : 640} y2="210" className="link" />
      {isDns && <line x1="505" y1="210" x2="640" y2="210" className="link" />}
      <circle key={activeStep} className={packetClass} cx="250" cy="210" r="12" />
      <text x="450" y="118" className="packet-label">{packetLabel}</text>
      <text x="450" y="340" className="caption">Animated packet follows the selected protocol step.</text>
    </svg>
  )
}

function Device({ x, y, label, server = false, router = false }) {
  return (
    <g transform={`translate(${x} ${y})`} className="device">
      {router ? (
        <>
          <circle cx="55" cy="55" r="52" />
          <path d="M25 55h60M55 25v60M35 35l40 40M75 35L35 75" />
        </>
      ) : server ? (
        <>
          <rect x="12" y="4" width="86" height="104" rx="10" />
          <line x1="28" y1="34" x2="82" y2="34" />
          <line x1="28" y1="58" x2="82" y2="58" />
          <circle cx="32" cy="82" r="5" />
        </>
      ) : (
        <>
          <rect x="8" y="18" width="96" height="68" rx="10" />
          <line x1="36" y1="102" x2="76" y2="102" />
          <line x1="56" y1="86" x2="56" y2="102" />
        </>
      )}
      <text x="55" y="140" textAnchor="middle">{label}</text>
    </g>
  )
}

export default App
