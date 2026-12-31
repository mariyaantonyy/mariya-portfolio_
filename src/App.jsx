import { ArrowDownRight, ArrowUpRight, Menu, X, Copy, Check, Compass, Download, Gamepad2, RotateCcw, Sparkles, Terminal as TerminalIcon, Minimize2, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'
import mariyaPhoto from './assets/mariya-photo.png'

const github = 'https://github.com/mariyaantonyy'
const projects = [
  { types: ['Full-stack'], number: '01', name: 'SkillSphere', category: 'TRAINING MANAGEMENT PORTAL', stack: ['React', 'Node.js', 'Express', 'MongoDB'], color: 'sage', description: 'A role-based training portal for students, coordinators, and HODs, with student registration, program management, attendance, evaluations, feedback, and reporting, plus REST APIs and JWT authentication.', features: ['Role-based student, coordinator, and HOD access', 'Program management, attendance, evaluations, and feedback', 'Reporting, REST APIs, and JWT authentication'] },
  { types: ['Full-stack'], number: '02', name: 'CareerTrack', category: 'CAREER MANAGEMENT APP', stack: ['React', 'Node.js', 'Express', 'MongoDB'], color: 'rose', description: 'A full-stack career management application built with React, Node.js, Express, and MongoDB, including frontend-backend integration.', features: ['Career management workflows', 'Frontend and backend integration'] },
  { types: ['Mobile', 'Full-stack'], number: '03', name: 'SkillHub', category: 'STUDENT PROJECT PLATFORM', stack: ['Django', 'Flutter', 'Python', 'MySQL'], color: 'blue', description: 'A platform for students to browse projects, submit work, and collaborate on academic activities with authentication and role-based access.', features: ['Browse projects and submit work', 'Student collaboration tools', 'Authentication and role-based access'] },
  { types: ['Web'], number: '04', name: 'Expense Tracker', category: 'WEB APP', stack: ['HTML', 'CSS', 'JavaScript'], color: 'violet', description: 'A personal expense tracker with categories, search, transaction history, interactive charts, and LocalStorage.', features: ['Categories, search, and transaction history', 'Interactive charts', 'LocalStorage persistence'] },
]

const skillGroups = [
  { name: 'Frontend', mark: '</>', skills: ['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'] },
  { name: 'Backend & Data', mark: '{ }', skills: ['Node.js', 'Express', 'Django', 'MongoDB', 'MySQL', 'Oracle'] },
  { name: 'Languages', mark: '01', skills: ['Python', 'Java', 'C', 'C++', 'SQL'] },
  { name: 'Mobile & Tools', mark: '↗', skills: ['Flutter', 'Figma', 'Git', 'GitHub', 'VS Code'] },
]

const discoveries = [
  { id: 'about', title: 'A little about Mariya', detail: 'Visit the About section.' },
  { id: 'project', title: 'Explore a project', detail: 'Open any project card.' },
  { id: 'skill', title: 'Find a skill connection', detail: 'Select a skill to see related projects.' },
  { id: 'education', title: 'Follow the education journey', detail: 'Open an education item.' },
  { id: 'achievement', title: 'Uncover an achievement', detail: 'Open the academic achievement item.' },
]

function TypingText({ text }) {
  const [visibleCharacters, setVisibleCharacters] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches ? text.length : 0)
  const textRef = useRef(null)
  useEffect(() => {
    const element = textRef.current
    if (!element) return undefined
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return undefined
    let timer
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setVisibleCharacters(0)
      let index = 0
      window.clearInterval(timer)
      timer = window.setInterval(() => {
        index += 1
        setVisibleCharacters(index)
        if (index >= text.length) window.clearInterval(timer)
      }, 42)
    }, { threshold: 0.65 })
    observer.observe(element)
    return () => { observer.disconnect(); window.clearInterval(timer) }
  }, [text])
  return <span className="typing-text" ref={textRef} role="text" aria-label={text}><span aria-hidden="true">{text.slice(0, visibleCharacters)}</span><i className="typing-cursor" aria-hidden="true" /></span>
}

function TerminalOutput({ text }) {
  const [visibleCharacters, setVisibleCharacters] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches ? text.length : 0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let index = 0
    const timer = window.setInterval(() => {
      index += 1
      setVisibleCharacters(index)
      if (index >= text.length) window.clearInterval(timer)
    }, 12)
    return () => window.clearInterval(timer)
  }, [text])
  return <span aria-label={text}><span aria-hidden="true">{text.slice(0, visibleCharacters)}</span>{visibleCharacters < text.length && <span className="terminal-caret" aria-hidden="true" />}</span>
}

function DeveloperTerminal({ onClose }) {
  const [history, setHistory] = useState([{ command: '', output: 'Welcome to Mariya’s portfolio terminal. Type “help” to explore.' }])
  const [command, setCommand] = useState('')
  const [minimized, setMinimized] = useState(false)
  const [closing, setClosing] = useState(false)
  const [historyPosition, setHistoryPosition] = useState(-1)
  const inputRef = useRef(null)
  const terminalHistoryRef = useRef(null)
  const commandHistoryRef = useRef([])
  const closeTimerRef = useRef(null)
  const commands = {
    help: 'Available commands: help, whoami, about, projects, skills, education, contact, clear',
    about: 'Mariya Antony is pursuing an MCA at Rajagiri College of Social Sciences and builds practical software.',
    whoami: 'Mariya Antony — software developer and MCA student in Kochi, Kerala. Open to opportunities.',
    projects: 'SkillSphere, CareerTrack, SkillHub, and Expense Tracker. Open a project card for its details.',
    skills: 'Frontend: React, JavaScript, HTML, CSS, Tailwind CSS. Backend and data: Node.js, Express, Django, MongoDB, MySQL, Oracle. Languages: Python, Java, C, C++, SQL. Mobile and tools: Flutter, Figma, Git, GitHub, VS Code.',
    education: 'MCA at Rajagiri College of Social Sciences (June 2026–present). BCA at St. Joseph’s College, Devagiri (July 2023–March 2026), CGPA 8.0/10.',
    contact: 'Email: mariyaanto2005@gmail.com. LinkedIn: linkedin.com/in/mariya-antony-9714b3301. GitHub: github.com/mariyaantonyy.',
  }
  useEffect(() => {
    if (!minimized) inputRef.current?.focus()
  }, [minimized])
  useEffect(() => {
    const historyElement = terminalHistoryRef.current
    if (historyElement) historyElement.scrollTop = historyElement.scrollHeight
  }, [history])
  useEffect(() => () => window.clearTimeout(closeTimerRef.current), [])
  const closeTerminal = useCallback(() => {
    if (closing) return
    setClosing(true)
    closeTimerRef.current = window.setTimeout(onClose, 180)
  }, [closing, onClose])
  useEffect(() => {
    const closeOnEscape = (event) => { if (event.key === 'Escape') closeTerminal() }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [closeTerminal])
  const runCommand = (event) => {
    event.preventDefault()
    const value = command.trim()
    if (!value) return
    commandHistoryRef.current.push(value)
    setHistoryPosition(-1)
    const key = value.toLowerCase()
    if (key === 'clear') setHistory([])
    else setHistory((items) => [...items, { command: value, output: commands[key] || `Command not found: ${value}. Type “help” for available commands.` }])
    setCommand('')
  }
  const moveHistory = (event) => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
    const commandsEntered = commandHistoryRef.current
    if (!commandsEntered.length) return
    event.preventDefault()
    const nextPosition = event.key === 'ArrowUp'
      ? Math.min(historyPosition + 1, commandsEntered.length - 1)
      : Math.max(historyPosition - 1, -1)
    setHistoryPosition(nextPosition)
    setCommand(nextPosition < 0 ? '' : commandsEntered[commandsEntered.length - 1 - nextPosition])
  }
  return <section className={`terminal-panel${minimized ? ' is-minimized' : ''}${closing ? ' is-closing' : ''}`} role="dialog" aria-modal="false" aria-labelledby="terminal-title">
    <header className="terminal-heading"><div><span className="terminal-dots" aria-hidden="true"><i /><i /><i /></span><strong id="terminal-title">MARIYA@PORTFOLIO:~</strong></div><div><button type="button" aria-label={minimized ? 'Restore terminal' : 'Minimize terminal'} onClick={() => setMinimized(!minimized)}><Minimize2 size={15} /></button><button type="button" aria-label="Close terminal" onClick={closeTerminal}><X size={17} /></button></div></header>
    {!minimized && <div className="terminal-body" onClick={() => inputRef.current?.focus()}><div className="terminal-history" ref={terminalHistoryRef} aria-live="polite">{history.map((item, index) => <div key={`${index}-${item.command}`} className="terminal-entry">{item.command && <p><span>mariya@portfolio:~$</span> {item.command}</p>}<p className="terminal-output"><TerminalOutput text={item.output} /></p></div>)}</div><form className="terminal-form" onSubmit={runCommand}><label htmlFor="terminal-command">mariya@portfolio:~$</label><input ref={inputRef} id="terminal-command" value={command} onKeyDown={moveHistory} onChange={(event) => setCommand(event.target.value)} autoComplete="off" spellCheck="false" aria-label="Terminal command" /></form></div>}
  </section>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [projectFilter, setProjectFilter] = useState('All')
  const [expandedSkillGroup, setExpandedSkillGroup] = useState('')
  const [copied, setCopied] = useState(false)
  const [trailOpen, setTrailOpen] = useState(false)
  const [visitedStops, setVisitedStops] = useState([])
  const [unlockedDiscoveries, setUnlockedDiscoveries] = useState([])
  const [discoveryNotice, setDiscoveryNotice] = useState(null)
  const [gameOpen, setGameOpen] = useState(false)
  const [gameScore, setGameScore] = useState(0)
  const [gameTime, setGameTime] = useState(20)
  const [gamePlaying, setGamePlaying] = useState(false)
  const [gameStars, setGameStars] = useState([])
  const [terminalOpen, setTerminalOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [selectedSkill, setSelectedSkill] = useState('')
  const [expandedJourney, setExpandedJourney] = useState('')
  const progressRef = useRef(null)
  const cursorRef = useRef(null)
  const unlockedRef = useRef(new Set())
  const noticeTimerRef = useRef(null)
  const unlockDiscovery = useCallback((id) => {
    if (unlockedRef.current.has(id)) return
    unlockedRef.current.add(id)
    setUnlockedDiscoveries((items) => [...items, id])
    setDiscoveryNotice(discoveries.find((item) => item.id === id))
    window.clearTimeout(noticeTimerRef.current)
    noticeTimerRef.current = window.setTimeout(() => setDiscoveryNotice(null), 2800)
  }, [])
  useEffect(() => () => window.clearTimeout(noticeTimerRef.current), [])
  useEffect(() => {
    document.documentElement.dataset.theme = 'dark'
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#090e16')
    localStorage.removeItem('mariya-theme')
  }, [])
  useEffect(() => {
    const sections = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      sections.forEach((section) => section.classList.add('is-visible'))
      return undefined
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined
    const targets = ['home', 'work', 'about', 'skills', 'education', 'contact'].map((id) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) {
        setActiveSection(visible.target.id)
        if (visible.target.id === 'about') unlockDiscovery('about')
        if (['work', 'about', 'skills', 'education', 'contact'].includes(visible.target.id)) {
          setVisitedStops((previous) => previous.includes(visible.target.id) ? previous : [...previous, visible.target.id])
        }
      }
    }, { threshold: [0.1, 0.25, 0.5], rootMargin: '-20% 0px -60% 0px' })
    targets.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [unlockDiscovery])
  useEffect(() => {
    const updateProgress = () => {
      const range = document.documentElement.scrollHeight - window.innerHeight
      const progress = range > 0 ? (window.scrollY / range) * 100 : 0
      progressRef.current?.style.setProperty('--progress', `${progress}%`)
    }
    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)
    return () => { window.removeEventListener('scroll', updateProgress); window.removeEventListener('resize', updateProgress) }
  }, [])
  useEffect(() => {
    const cursor = cursorRef.current
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(pointer: fine)').matches
    if (!cursor || prefersReducedMotion || !finePointer) return undefined
    let frame = 0
    const moveCursorGlow = (event) => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        cursor.style.transform = `translate3d(${event.clientX - 150}px, ${event.clientY - 150}px, 0)`
        cursor.style.opacity = '1'
      })
    }
    const hideCursorGlow = () => { cursor.style.opacity = '0' }
    window.addEventListener('pointermove', moveCursorGlow, { passive: true })
    document.addEventListener('pointerleave', hideCursorGlow)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', moveCursorGlow)
      document.removeEventListener('pointerleave', hideCursorGlow)
    }
  }, [])
  useEffect(() => {
    const closeOnEscape = (event) => { if (event.key === 'Escape') { setMenuOpen(false); setSelectedProject(null) } }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])
  useEffect(() => {
    if (!gamePlaying) return undefined
    const timer = window.setInterval(() => {
      setGameTime((time) => {
        if (time <= 1) { window.clearInterval(timer); setGamePlaying(false); return 0 }
        return time - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [gamePlaying])
  useEffect(() => {
    if (!gamePlaying) return undefined
    const timeouts = []
    const spawnStar = () => {
      const id = `${Date.now()}-${Math.random()}`
      setGameStars((stars) => [...stars.slice(-2), { id, x: 8 + Math.random() * 84, y: 12 + Math.random() * 76 }])
      timeouts.push(window.setTimeout(() => {
        setGameStars((stars) => stars.filter((star) => star.id !== id))
      }, 1050))
    }
    spawnStar()
    const targetTimer = window.setInterval(spawnStar, 430)
    return () => {
      window.clearInterval(targetTimer)
      timeouts.forEach((timeout) => window.clearTimeout(timeout))
    }
  }, [gamePlaying])
  useEffect(() => {
    const closeGameOnEscape = (event) => { if (event.key === 'Escape') { setGamePlaying(false); setGameOpen(false) } }
    window.addEventListener('keydown', closeGameOnEscape)
    return () => window.removeEventListener('keydown', closeGameOnEscape)
  }, [])
  const closeMenu = () => setMenuOpen(false)
  const visibleProjects = projects.filter((project) => projectFilter === 'All' || project.types.includes(projectFilter))
  const selectedProjectIndex = selectedProject ? projects.findIndex((project) => project.number === selectedProject.number) : -1
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('mariyaanto2005@gmail.com')
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = 'mailto:mariyaanto2005@gmail.com'
    }
  }
  const startGame = () => { setGameScore(0); setGameTime(20); setGameStars([]); setGamePlaying(true) }
  const catchStar = (id) => {
    if (!gamePlaying) return
    setGameScore((score) => score + 1)
    setGameStars((stars) => stars.filter((star) => star.id !== id))
  }
  const closeGame = () => { setGamePlaying(false); setGameOpen(false) }

  return (
    <main id="main-content">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <div className="cursor-aura" ref={cursorRef} aria-hidden="true" />
      {terminalOpen && <DeveloperTerminal onClose={() => setTerminalOpen(false)} />}
      <button type="button" className="terminal-launcher" aria-label="Open interactive developer terminal" onClick={() => setTerminalOpen(true)}><TerminalIcon size={17} /><span>TERMINAL</span></button>
      {discoveryNotice && <div className="discovery-toast" role="status"><Check size={16} /><span><strong>Discovery unlocked</strong>{discoveryNotice.title}</span></div>}
      <aside className={`trail-widget${trailOpen ? ' is-open' : ''}`} aria-label="Portfolio Trail navigation">
        {trailOpen && <div className="trail-panel" id="trail-panel">
          <div className="trail-panel-heading"><div><span>PORTFOLIO DISCOVERIES</span><strong>{unlockedDiscoveries.length} / 5 FOUND</strong></div><div className="trail-progress"><i style={{ width: `${unlockedDiscoveries.length * 20}%` }} /></div></div>
          <nav aria-label="Explore portfolio sections">{[['work', 'Projects'], ['about', 'About'], ['skills', 'Skills'], ['education', 'Education'], ['contact', 'Contact']].map(([id, label], index) => <a href={`#${id}`} key={id} onClick={() => setTrailOpen(false)}><span className="trail-stop-number">0{index + 1}</span><span>{label}</span>{visitedStops.includes(id) ? <Check size={15} /> : <ArrowUpRight size={14} />}</a>)}</nav>
          <div className="discovery-list" aria-label="Discovery progress">{discoveries.map((discovery) => { const found = unlockedDiscoveries.includes(discovery.id); return <div className={found ? 'is-found' : ''} key={discovery.id}><span>{found ? <Check size={13} /> : <span className="discovery-number">{discoveries.indexOf(discovery) + 1}</span>}</span><div><strong>{discovery.title}</strong><small>{discovery.detail}</small></div></div> })}</div>
          <p>{unlockedDiscoveries.length === discoveries.length ? 'All discoveries found — thanks for exploring!' : 'Complete the discoveries as you explore.'}</p>
        </div>}
        <button className="trail-toggle" type="button" aria-expanded={trailOpen} aria-controls="trail-panel" onClick={() => setTrailOpen(!trailOpen)}><Compass size={18} /><span>{trailOpen ? 'CLOSE TRAIL' : 'EXPLORE'}</span><span className="trail-score">{unlockedDiscoveries.length}/5</span></button>
      </aside>
      <header className="nav">
        <a className="wordmark" href="#home" onClick={closeMenu}>MARIYA ANTONY</a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav id="main-navigation" className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          {[['work', 'Projects', '04'], ['about', 'About'], ['skills', 'Skills'], ['education', 'Education']].map(([id, label, count]) => <a key={id} href={`#${id}`} className={activeSection === id ? 'active' : ''} aria-current={activeSection === id ? 'location' : undefined} onClick={closeMenu}>{label}{count && <span>{count}</span>}</a>)}
          <a className={`nav-contact ${activeSection === 'contact' ? 'active' : ''}`} aria-current={activeSection === 'contact' ? 'location' : undefined} href="mailto:mariyaanto2005@gmail.com" onClick={closeMenu}>Contact <ArrowUpRight size={15} /></a>
        </nav>
        <div className="nav-actions"><a className="nav-resume" href="/Mariya-Antony-Resume.pdf" download>Resume</a><button className="nav-game" type="button" onClick={() => { setGameOpen(true); closeMenu() }}><Gamepad2 size={16} /> Play Game</button></div>
      </header>

      {gameOpen && <div className="game-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeGame() }}>
        <section className="game-dialog" role="dialog" aria-modal="true" aria-labelledby="game-title">
          <button className="game-close" type="button" aria-label="Close game" onClick={closeGame}><X size={19} /></button>
          <div className="game-kicker"><Sparkles size={14} /> A LITTLE SIDE QUEST</div>
          <h2 id="game-title">Catch the <span>spark.</span></h2>
          <p className="game-intro">A tiny reflex challenge. Catch as many stars as you can in 20 seconds.</p>
          <div className="game-scorebar"><div><span>SCORE</span><strong>{String(gameScore).padStart(2, '0')}</strong></div><div><span>TIME LEFT</span><strong className={gameTime <= 5 ? 'time-warning' : ''}>00:{String(gameTime).padStart(2, '0')}</strong></div><div className="game-best"><span>GOAL</span><strong>15+</strong></div></div>
          <div className={`game-arena${gamePlaying ? ' is-playing' : ''}`}>
            <div className="arena-grid" aria-hidden="true" />
            <span className="arena-orb orb-one" aria-hidden="true" /><span className="arena-orb orb-two" aria-hidden="true" />
            {gamePlaying ? gameStars.map((star) => <button className="star-target" type="button" key={star.id} aria-label="Catch a star" onClick={() => catchStar(star.id)} style={{ left: `${star.x}%`, top: `${star.y}%` }}>✦</button>) : <div className="arena-message"><span className="arena-star">✦</span><strong>{gameTime === 0 ? gameScore >= 15 ? 'Brilliant run!' : 'Nice try!' : 'Ready when you are?'}</strong><span>{gameTime === 0 ? `${gameScore} stars collected` : 'Click the stars before they disappear.'}</span></div>}
            {gamePlaying && <span className="arena-hint">CATCH IT! ✦</span>}
          </div>
          <div className="game-footer"><span>NO DOWNLOADS · JUST FOR FUN</span><button type="button" className="game-start" onClick={startGame}>{gameTime === 0 ? <><RotateCcw size={15} /> Play again</> : gamePlaying ? <><RotateCcw size={15} /> Restart</> : <><Gamepad2 size={15} /> Start playing</>}</button></div>
        </section>
      </div>}

      <section className="hero wrap reveal" id="home">
        <div className="hero-top"><span>HEY, I'M MARIYA</span><span>KOCHI, KERALA · OPEN TO OPPORTUNITIES</span></div>
        <div className="hero-main">
          <div className="hero-intro"><h1>BUILDING<br /><span className="highlight">USEFUL</span><br />SOFTWARE</h1><div className="hero-description"><span>[ WEB · DATA · MOBILE ]</span><p>I build practical applications that connect people, solve everyday problems, and make useful ideas work.</p><a className="resume-download" href="/Mariya-Antony-Resume.pdf" download><Download size={16} /><span>DOWNLOAD RESUME</span><ArrowDownRight className="resume-download-arrow" size={15} /></a></div></div>
          <aside className="hero-stats" aria-label="Developer profile"><div className="stats-heading"><span>DEVELOPER PROFILE</span><span className="status"><i /> AVAILABLE</span></div><div className="stats-numbers"><div><strong>04</strong><span>PROJECTS</span></div><div><strong>MCA</strong><span>STUDENT</span></div></div><dl><div><dt>ROLE</dt><dd>SOFTWARE DEVELOPER</dd></div><div><dt>STACK</dt><dd>REACT / NODE / PYTHON</dd></div><div><dt>FOCUS</dt><dd>WEB / MOBILE APPS</dd></div><div><dt>LOCATION</dt><dd>KOCHI, INDIA</dd></div></dl></aside>
        </div>
        <div className="hero-bottom"><span><small>STATUS</small> OPEN TO OPPORTUNITIES</span><span><small>BUILDING WITH</small> REACT / DJANGO / FLUTTER</span><span><small>EDUCATION</small> MCA · 2026—PRESENT</span><a className="round-link" href="#work" aria-label="Scroll to projects"><ArrowDownRight /></a></div>
        <div className="hero-art" aria-hidden="true" />
      </section>

      <section className="work wrap reveal" id="work">
        <div className="section-heading"><div><span className="eyebrow">ACADEMIC & PERSONAL PROJECTS</span><h2><TypingText text="Selected projects" /><span className="sup">(04)</span></h2></div><p>Web apps, platforms<br />and practical tools.</p></div>
        <div className="project-filters" role="group" aria-label="Filter projects">{['All', 'Full-stack', 'Mobile', 'Web'].map((filter) => <button type="button" key={filter} className={projectFilter === filter ? 'selected' : ''} aria-pressed={projectFilter === filter} onClick={() => setProjectFilter(filter)}>{filter}<span>{filter === 'All' ? projects.length : projects.filter((project) => project.types.includes(filter)).length}</span></button>)}</div>
        <div className="project-grid">{visibleProjects.map((project) => <button type="button" className="project project-card-button" onClick={() => { setSelectedProject(project); unlockDiscovery('project') }} key={project.number} aria-label={`View details for ${project.name}`}><div className={`project-image ${project.color}`}><div className="project-preview"><span className="project-preview-label">{project.category}</span><strong>{project.name}</strong><div className="project-tech">{project.stack.map((item) => <span key={item}>{item}</span>)}</div></div><span className="project-arrow"><ArrowUpRight /></span><span className="project-num">{project.number} / 04</span></div><div className="project-info"><div><span className="eyebrow">{project.category}</span><h3>{project.name}</h3><p>{project.description}</p></div><span className="project-year">DETAILS</span></div></button>)}</div>
      </section>

      {selectedProject && <div className="detail-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProject(null) }}><section className="project-dialog" key={selectedProject.number} role="dialog" aria-modal="true" aria-labelledby="project-dialog-title"><button className="game-close" type="button" autoFocus aria-label="Close project details" onClick={() => setSelectedProject(null)}><X size={19} /></button><span className="eyebrow">{selectedProject.category}</span><h2 id="project-dialog-title">{selectedProject.name}</h2><h3>Project overview</h3><p>{selectedProject.description}</p><h3>Technologies</h3><div className="project-tech">{selectedProject.stack.map((item) => <span key={item}>{item}</span>)}</div><h3>Features</h3><ul>{selectedProject.features.map((feature) => <li key={feature}>{feature}</li>)}</ul><div className="project-dialog-footer"><a className="text-link" href={github} target="_blank" rel="noreferrer">GitHub profile <ExternalLink size={15} /></a><nav aria-label="Navigate projects"><button type="button" onClick={() => setSelectedProject(projects[(selectedProjectIndex - 1 + projects.length) % projects.length])}><ChevronLeft size={16} /> Previous</button><span>{String(selectedProjectIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span><button type="button" onClick={() => setSelectedProject(projects[(selectedProjectIndex + 1) % projects.length])}>Next <ChevronRight size={16} /></button></nav></div></section></div>}

      <section className="about reveal" id="about"><div className="about-inner wrap"><div className="about-photo"><img src={mariyaPhoto} alt="Mariya standing outdoors in a garden" /></div><div className="about-copy"><span className="eyebrow">A LITTLE ABOUT ME</span><h2><TypingText text="MCA student. Developer at heart." /></h2><p>I am pursuing a Master of Computer Applications at Rajagiri College of Social Sciences. I enjoy problem-solving and building useful software, from full-stack web apps to mobile and student collaboration tools.</p><a className="text-link" href="https://www.linkedin.com/in/mariya-antony-9714b3301" target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={16} /></a><div className="services"><span>TECHNICAL TOOLKIT</span><p>Python / Java / C / C++ / SQL / HTML / CSS / JavaScript / React / Tailwind CSS / Django / Node.js / Express / Flutter / MySQL / MongoDB / Oracle / Git / GitHub / VS Code / Figma</p></div></div></div></section>

      <section className="skills-section wrap reveal" id="skills">
        <div className="section-heading"><div><span className="eyebrow">TOOLS I BUILD WITH</span><h2><TypingText text="Skills & toolkit" /><span className="sup">(21)</span></h2></div><p>My current technology stack.</p></div>
        <div className="skill-groups" aria-label="Technology skills">{skillGroups.map((group) => {
          const isExpanded = expandedSkillGroup === group.name
          return <button className={`skill-group-card${isExpanded ? ' expanded' : ''}`} type="button" key={group.name} aria-expanded={isExpanded} onClick={() => setExpandedSkillGroup(isExpanded ? '' : group.name)}><span className="skill-group-mark" aria-hidden="true">{group.mark}</span><span className="skill-group-copy"><strong>{group.name}</strong><span>{group.skills.length} skills</span>{isExpanded && <span className="skill-group-list">{group.skills.join(' · ')}</span>}</span><ArrowDownRight className="skill-group-arrow" size={18} /></button>
        })}</div>
        <div className="skill-explorer"><span className="eyebrow">EXPLORE A SKILL</span><div>{skillGroups.flatMap((group) => group.skills).map((skill) => <button type="button" className={selectedSkill === skill ? 'active' : ''} key={skill} aria-pressed={selectedSkill === skill} onClick={() => { const nextSkill = selectedSkill === skill ? '' : skill; setSelectedSkill(nextSkill); if (nextSkill) unlockDiscovery('skill') }}>{skill}</button>)}</div>{selectedSkill && <p aria-live="polite"><strong>Projects using {selectedSkill}:</strong> {projects.filter((project) => project.stack.includes(selectedSkill)).map((project) => project.name).join(' · ') || 'No listed project uses this skill yet.'}</p>}</div>
      </section>

      <section className="education wrap reveal" id="education">
        <div className="section-heading"><div><span className="eyebrow">THE LEARNING SO FAR</span><h2><TypingText text="Education" /><span className="sup">& more</span></h2></div><p>Curiosity, practice<br />and steady progress.</p></div>
        <div className="education-grid">
          <div className="education-list">
            <article className="education-item"><button type="button" aria-expanded={expandedJourney === 'mca'} onClick={() => { setExpandedJourney(expandedJourney === 'mca' ? '' : 'mca'); unlockDiscovery('education') }}><span className="eyebrow">JUNE 2026 - PRESENT</span><h3>Master of Computer Applications</h3><p>Rajagiri College of Social Sciences (Autonomous), Kalamassery, Kochi</p>{expandedJourney === 'mca' && <span className="journey-detail">Currently pursuing postgraduate study in computer applications.</span>}</button></article>
            <article className="education-item"><button type="button" aria-expanded={expandedJourney === 'bca'} onClick={() => { setExpandedJourney(expandedJourney === 'bca' ? '' : 'bca'); unlockDiscovery('education') }}><span className="eyebrow">JULY 2023 - MARCH 2026</span><h3>Bachelor of Computer Applications</h3><p>St. Joseph's College (Autonomous), Devagiri, Calicut | CGPA 8.0/10</p>{expandedJourney === 'bca' && <span className="journey-detail">Completed undergraduate study with a CGPA of 8.0/10.</span>}</button></article>
            <article className="education-item"><button type="button" aria-expanded={expandedJourney === 'achievement'} onClick={() => { setExpandedJourney(expandedJourney === 'achievement' ? '' : 'achievement'); unlockDiscovery('achievement') }}><span className="eyebrow">ACADEMIC ACHIEVEMENTS</span><h3>Strong foundations</h3><p>Class XII: 97.58% | Class X: 100%</p>{expandedJourney === 'achievement' && <span className="journey-detail">Academic results listed on Mariya’s portfolio.</span>}</button></article>
          </div>
          <div className="resume-details"><div><span className="eyebrow">CERTIFICATIONS</span><ul>
            <li><details className="certification-accordion"><summary>Python with Flask</summary><span>RISS Technologies</span></details></li>
            <li><details className="certification-accordion"><summary>Figma UI/UX Mastery</summary><span>TechByHeart</span></details></li>
            <li><details className="certification-accordion"><summary>Flutter and Dart Certified Developer Programme</summary><span>Maitexa Technologies</span></details></li>
            <li><details className="certification-accordion"><summary>Certified Cyber Security Analyst</summary><span>REDTEAM360</span></details></li>
          </ul></div><div><span className="eyebrow">LANGUAGES</span><p>English / Malayalam / Hindi</p></div></div>
        </div>
      </section>

      <footer className="footer wrap reveal" id="contact">
        <div className="footer-banner"><span>AVAILABLE FOR OPPORTUNITIES</span><div><a href="mailto:mariyaanto2005@gmail.com">LET'S TALK <ArrowUpRight size={15} /></a></div></div>
        <div className="footer-main">
          <div className="footer-brand"><span className="eyebrow">LET'S BUILD SOMETHING USEFUL</span><h2><TypingText text="So you can make it." /></h2><p>Have an idea or a project in mind? I’d love to hear about it.</p><div className="contact-actions"><a className="footer-cta" href="mailto:mariyaanto2005@gmail.com">Email Mariya <ArrowUpRight /></a><button className="copy-email" type="button" onClick={copyEmail}>{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? 'Copied' : 'Copy email'}</button></div></div>
          <div className="footer-links">
            <div><span>EXPLORE</span><a href="#work">Projects</a><a href="#about">About me</a><a href="#skills">Skills</a><a href="#education">Education</a></div>
            <div><span>CONNECT</span><a href="mailto:mariyaanto2005@gmail.com">Email</a><a href="https://www.linkedin.com/in/mariya-antony-9714b3301" target="_blank" rel="noreferrer">LinkedIn</a><a href={github} target="_blank" rel="noreferrer">GitHub</a></div>
            <div><span>BASED IN</span><p>Kochi, Kerala<br />India</p><a href="tel:+916282453752">+91 62824 53752</a></div>
          </div>
        </div>
        <div className="footer-bottom"><a className="wordmark" href="#home">MARIYA ANTONY</a><span>SOFTWARE DEVELOPER · MCA STUDENT</span><span>© 2026 MARIYA ANTONY</span></div>
      </footer>
    </main>
  )
}

export default App

