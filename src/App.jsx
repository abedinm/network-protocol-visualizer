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
import './App.css'

const protocols = {
  tcp: {
    label: 'TCP Handshake',
    mode: 'client-server',
    nodes: ['Client', 'Server'],
    steps: [
      ['SYN', 'Client asks to start a TCP connection and sends its initial sequence number.', 'forward'],
      ['SYN-ACK', 'Server agrees and acknowledges the client sequence number.', 'backward'],
      ['ACK', 'Client acknowledges the server sequence number. The connection is established.', 'forward'],
    ],
    exam: 'TCP uses a three-way handshake: SYN, SYN-ACK, and ACK. This process synchronizes sequence numbers and confirms that both devices are ready for reliable communication before data transfer begins.',
    quiz: {
      question: 'Which message completes the TCP three-way handshake?',
      options: ['SYN', 'SYN-ACK', 'ACK', 'FIN'],
      answer: 2,
    },
  },
  dns: {
    label: 'DNS Lookup',
    mode: 'dns',
    nodes: ['Client', 'Resolver', 'DNS Server'],
    steps: [
      ['Query', 'Client asks the resolver for the IP address of a domain name.', 'forward'],
      ['Recursive search', 'Resolver checks cache or asks DNS hierarchy for the answer.', 'forward'],
      ['Response', 'Resolver returns the IP address to the client.', 'backward'],
      ['Connect', 'Client uses the IP address to reach the destination server.', 'forward'],
    ],
    exam: 'DNS translates human-readable domain names into IP addresses. A client asks a DNS resolver, the resolver finds or retrieves the matching record, and the IP address is returned so the client can connect.',
    quiz: {
      question: 'What is the main purpose of DNS?',
      options: ['Encrypt packets', 'Translate names to IP addresses', 'Assign MAC addresses', 'Choose OSPF routes'],
      answer: 1,
    },
  },
  http: {
    label: 'HTTP Request',
    mode: 'client-server',
    nodes: ['Browser', 'Web Server'],
    steps: [
      ['Request', 'Browser sends an HTTP request such as GET /index.html.', 'forward'],
      ['Process', 'Server finds the resource, runs app logic if needed, and prepares a response.', 'server'],
      ['Response', 'Server returns status code, headers, and body.', 'backward'],
      ['Render', 'Browser displays the content to the user.', 'client'],
    ],
    exam: 'HTTP is a request-response protocol. The client sends a request to a server, the server processes it, and then returns an HTTP response containing a status code, headers, and content.',
    quiz: {
      question: 'Which HTTP status code usually means success?',
      options: ['200', '404', '500', '301'],
      answer: 0,
    },
  },
  ospf: {
    label: 'OSPF',
    mode: 'routing',
    nodes: ['Router A', 'Router B', 'Router C'],
    steps: [
      ['Hello', 'Routers discover neighbors using Hello packets.'],
      ['Adjacency', 'Neighbors form an adjacency when settings match.'],
      ['LSA flood', 'Routers share link-state advertisements.'],
      ['SPF calculation', 'Each router runs Dijkstra SPF to choose shortest paths.'],
    ],
    exam: 'OSPF is a link-state routing protocol. Routers form neighbor adjacencies, flood link-state information, build the same topology database, and calculate shortest paths using SPF.',
    quiz: {
      question: 'Which algorithm is associated with OSPF path calculation?',
      options: ['Bellman-Ford', 'Dijkstra SPF', 'CSMA/CD', 'DHCP DORA'],
      answer: 1,
    },
  },
  eigrp: {
    label: 'EIGRP',
    mode: 'routing',
    nodes: ['Router A', 'Router B', 'Router C'],
    steps: [
      ['Hello', 'EIGRP routers discover neighbors.'],
      ['Update', 'Routers exchange route information when needed.'],
      ['DUAL', 'DUAL selects successor and feasible successor routes.'],
      ['Install route', 'Best loop-free route is placed in the routing table.'],
    ],
    exam: 'EIGRP is an advanced distance-vector routing protocol. It uses neighbor relationships and the DUAL algorithm to find efficient loop-free routes and backup feasible successors.',
    quiz: {
      question: 'What algorithm does EIGRP use?',
      options: ['DUAL', 'SPF', 'DORA', 'ARP cache'],
      answer: 0,
    },
  },
  arp: {
    label: 'ARP',
    mode: 'client-server',
    nodes: ['Host A', 'Host B'],
    steps: [
      ['ARP request', 'Host A broadcasts: Who has this IP address?', 'forward'],
      ['ARP reply', 'Host B replies with its MAC address.', 'backward'],
      ['Cache', 'Host A stores the IP-to-MAC mapping in its ARP cache.', 'client'],
      ['Frame sent', 'Host A sends the Ethernet frame to Host B MAC address.', 'forward'],
    ],
    exam: 'ARP maps an IPv4 address to a MAC address on a local network. A host broadcasts an ARP request, the owner of the IP replies with its MAC address, and the sender caches the mapping.',
    quiz: {
      question: 'ARP resolves an IP address into what?',
      options: ['Port number', 'MAC address', 'DNS name', 'Subnet mask'],
      answer: 1,
    },
  },
  dhcp: {
    label: 'DHCP',
    mode: 'client-server',
    nodes: ['Client', 'DHCP Server'],
    steps: [
      ['Discover', 'Client broadcasts to find a DHCP server.', 'forward'],
      ['Offer', 'Server offers an available IP configuration.', 'backward'],
      ['Request', 'Client requests the offered address.', 'forward'],
      ['Acknowledge', 'Server confirms the lease and network settings.', 'backward'],
    ],
    exam: 'DHCP automatically assigns IP configuration to clients. The process is remembered as DORA: Discover, Offer, Request, Acknowledge.',
    quiz: {
      question: 'What does DORA stand for in DHCP?',
      options: ['Data, Open, Route, Ack', 'Discover, Offer, Request, Acknowledge', 'Domain, Option, Relay, Address', 'Discover, OSPF, Reply, ARP'],
      answer: 1,
    },
  },
}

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
              <button className={topic === id ? 'active' : ''} key={id} onClick={() => switchTopic(id)}>
                {item.label}
              </button>
            ))}
          </div>
        </aside>

        <section className="visual-panel">
          <div className="panel-head">
            <div>
              <span className="kicker">{protocol.label}</span>
              <h2>{protocol.steps[activeStep][0]}</h2>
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
              <button className={activeStep === index ? 'active' : ''} key={label} onClick={() => setActiveStep(index)}>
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
                onClick={() => setQuizChoice(index)}
              >
                {option}
              </button>
            ))}
          </div>
          {quizChoice !== null && (
            <div className={`feedback ${correct ? 'good' : 'bad'}`}>
              {correct ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
              {correct ? 'Correct. Nice packet brain.' : 'Not quite. Review the animated steps, then try again.'}
            </div>
          )}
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
