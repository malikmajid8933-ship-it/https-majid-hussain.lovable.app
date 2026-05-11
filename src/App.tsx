import { useState } from 'react'
import {
  ArrowRight,
  Award,
  BarChart3,
  BrainCircuit,
  BriefcaseBusiness,
  FolderKanban,
  Globe,
  GraduationCap,
  Mail,
  Menu,
  Microscope,
  Palette,
  Sparkles,
  X,
} from 'lucide-react'
import './App.css'

type NavItem = {
  label: string
  href: string
}

type HighlightCard = {
  title: string
  description: string
  icon: typeof Sparkles
}

type SkillCard = HighlightCard & {
  items: string[]
}

type TimelineEntry = {
  title: string
  context: string
  period: string
  description: string
}

type ProjectCard = HighlightCard & {
  stack: string[]
}

type CertificationCard = {
  title: string
  issuer: string
  status: string
}

type ResearchTopic = HighlightCard & {
  focus: string
}

type ContactCard = {
  title: string
  value: string
  href: string
  icon: typeof Mail
}

const navItems: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

const highlights: HighlightCard[] = [
  {
    title: 'AI Automation',
    description: 'Building streamlined digital workflows that combine LLM reasoning, analytics, and human-centered decision support.',
    icon: BrainCircuit,
  },
  {
    title: 'Machine Learning',
    description: 'Exploring practical ML solutions for classification, prediction, and insight generation with measurable product impact.',
    icon: Sparkles,
  },
  {
    title: 'Modern Product Design',
    description: 'Translating research and usability thinking into interfaces that feel premium, intuitive, and conversion-aware.',
    icon: Palette,
  },
]

const skills: SkillCard[] = [
  {
    title: 'AI & Automation',
    description: 'Workflow orchestration for intelligent assistants, content pipelines, and decision support experiences.',
    items: ['Prompt engineering', 'Agent-style automations', 'Automation-first product thinking'],
    icon: BrainCircuit,
  },
  {
    title: 'Machine Learning',
    description: 'Applying supervised learning concepts, data preparation, experimentation, and performance evaluation.',
    items: ['Model evaluation', 'Feature thinking', 'Data storytelling'],
    icon: Sparkles,
  },
  {
    title: 'Social Media Analytics',
    description: 'Turning campaign and audience activity into dashboards, insights, and actionable performance recommendations.',
    items: ['KPI tracking', 'Audience segmentation', 'Reporting dashboards'],
    icon: BarChart3,
  },
  {
    title: 'UX/UI Design',
    description: 'Designing polished flows, clear interfaces, and smooth interactions for digital products with a strong visual identity.',
    items: ['Wireframing', 'Interaction design', 'Design systems'],
    icon: Palette,
  },
  {
    title: 'Web Development',
    description: 'Crafting responsive and engaging frontends with React, TypeScript, performance-minded layouts, and reusable components.',
    items: ['React + TypeScript', 'Responsive layouts', 'Interactive UI states'],
    icon: Globe,
  },
  {
    title: 'Research & Learning',
    description: 'Connecting academic foundations with applied experimentation across AI, design, and digital product strategy.',
    items: ['Rapid prototyping', 'Problem framing', 'Continuous iteration'],
    icon: Microscope,
  },
]

const experience: TimelineEntry[] = [
  {
    title: 'Artificial Intelligence Undergraduate',
    context: 'The Islamia University of Bahawalpur',
    period: '2022 — Present',
    description: 'Developing a strong base in intelligent systems, data-driven problem solving, and applied machine learning while building a portfolio of modern digital products.',
  },
  {
    title: 'Independent AI & Analytics Builder',
    context: 'Academic and personal projects',
    period: '2024 — Present',
    description: 'Creating AI-enabled dashboards, automation concepts, and insight-focused tools that merge product thinking with measurable reporting workflows.',
  },
  {
    title: 'UX/UI & Frontend Designer',
    context: 'Portfolio, prototypes, and case studies',
    period: '2023 — Present',
    description: 'Designing and shipping premium interfaces that balance aesthetics, usability, and responsiveness for internship-ready showcase projects.',
  },
]

const projects: ProjectCard[] = [
  {
    title: 'AI-Automated Social Media Analytics Dashboard',
    description: 'A concept dashboard that blends automated insight generation, campaign monitoring, and executive-ready reporting for smarter social growth.',
    stack: ['AI insights', 'Dashboard UX', 'Performance analytics'],
    icon: BarChart3,
  },
  {
    title: 'UX/UI Redesign Prototype',
    description: 'A polished redesign focused on frictionless navigation, improved hierarchy, and modern glassmorphism interactions for better user engagement.',
    stack: ['User flows', 'Visual hierarchy', 'Interactive prototype'],
    icon: Palette,
  },
  {
    title: 'Portfolio Website',
    description: 'A futuristic personal website showcasing AI, design, and development capabilities with premium presentation and responsive storytelling.',
    stack: ['React', 'TypeScript', 'Responsive UI'],
    icon: FolderKanban,
  },
]

const certifications: CertificationCard[] = [
  {
    title: 'Machine Learning Foundations',
    issuer: 'Specialized online coursework',
    status: 'Applied through academic and portfolio projects',
  },
  {
    title: 'UX/UI Design Principles',
    issuer: 'Design-focused guided learning',
    status: 'Focused on wireframing, hierarchy, and product usability',
  },
  {
    title: 'Responsive Web Development',
    issuer: 'Hands-on frontend practice',
    status: 'Centered on React interfaces and modern web experiences',
  },
]

const researchTopics: ResearchTopic[] = [
  {
    title: 'Human-Centered AI',
    description: 'Designing AI tools that feel trustworthy, understandable, and useful in real decision-making environments.',
    focus: 'Usability, interpretability, and applied product design',
    icon: GraduationCap,
  },
  {
    title: 'AI for Digital Growth',
    description: 'Exploring how predictive insights and automation can improve marketing intelligence and content optimization.',
    focus: 'Analytics, recommendation logic, and performance tracking',
    icon: BarChart3,
  },
  {
    title: 'Agentic Workflows',
    description: 'Studying how multi-step automated systems can support research, reporting, and productivity use cases.',
    focus: 'Task automation, orchestration, and workflow design',
    icon: Microscope,
  },
]

const contactCards: ContactCard[] = [
  {
    title: 'GitHub',
    value: 'github.com/malikmajid8933-ship-it',
    href: 'https://github.com/malikmajid8933-ship-it',
    icon: Globe,
  },
  {
    title: 'Project Showcase',
    value: 'Explore AI, UX/UI, and frontend case-study work',
    href: '#projects',
    icon: FolderKanban,
  },
  {
    title: 'Email',
    value: 'Internship and collaboration inquiries welcome',
    href: '#contact',
    icon: Mail,
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="app-shell">
      <div className="background-video-wrapper" aria-hidden="true">
        <div className="background-video">
          <span className="aurora aurora-one" />
          <span className="aurora aurora-two" />
          <span className="aurora aurora-three" />
        </div>
        <div className="background-overlay" />
      </div>

      <header className="site-header">
        <a className="brand" href="#hero" onClick={closeMenu}>
          <span className="brand-mark">MH</span>
          <span>
            <strong>Majid Hussain</strong>
            <small>AI Portfolio</small>
          </span>
        </a>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav id="site-navigation" className={menuOpen ? 'site-nav open' : 'site-nav'}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Let&apos;s Connect
          </a>
        </nav>
      </header>

      <main>
        <section className="hero-section panel" id="hero">
          <div className="hero-copy">
            <div className="hero-chip">
              <Sparkles size={16} />
              AI undergraduate · machine learning · premium digital experiences
            </div>
            <p className="eyebrow">Future-ready AI portfolio</p>
            <h1>
              Majid Hussain designs <span>intelligent, elegant, and impactful</span> digital
              solutions.
            </h1>
            <p className="hero-description">
              An Artificial Intelligence undergraduate at The Islamia University of Bahawalpur,
              focused on AI automation, machine learning, UX/UI design, social media analytics,
              and modern web development for internship-ready products.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#projects">
                Explore Projects <ArrowRight size={18} />
              </a>
              <a className="secondary-button" href="#contact">
                Contact Majid
              </a>
            </div>
          </div>

          <div className="hero-showcase glass-card">
            <div className="hero-stat-row">
              <div>
                <span>Focus Areas</span>
                <strong>AI · ML · UX</strong>
              </div>
              <div>
                <span>Location</span>
                <strong>Bahawalpur, PK</strong>
              </div>
            </div>
            <div className="hero-grid">
              {highlights.map(({ title, description, icon: Icon }) => (
                <article className="mini-card" key={title}>
                  <Icon size={20} />
                  <h2>{title}</h2>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section" id="about">
          <div className="section-heading">
            <p className="eyebrow">About</p>
            <h2>Bridging AI, design, and digital strategy.</h2>
          </div>
          <div className="about-layout">
            <article className="glass-card story-card">
              <p>
                Majid Hussain is building a strong interdisciplinary profile where artificial
                intelligence meets product design and front-end execution. His work centers on
                turning ideas into practical, visually refined experiences that feel modern,
                useful, and measurable.
              </p>
              <p>
                From intelligent dashboards to portfolio-grade interfaces, he enjoys combining
                machine learning curiosity with clean UX decisions and polished web development to
                create standout internship applications and real-world digital solutions.
              </p>
            </article>
            <div className="stat-stack">
              <article className="glass-card stat-card">
                <BriefcaseBusiness size={22} />
                <strong>Applied mindset</strong>
                <span>AI concepts translated into internship-ready showcase projects.</span>
              </article>
              <article className="glass-card stat-card">
                <GraduationCap size={22} />
                <strong>Academic foundation</strong>
                <span>Grounded in artificial intelligence studies at IUB Bahawalpur.</span>
              </article>
            </div>
          </div>
        </section>

        <section className="content-section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">Skills</p>
            <h2>Core capabilities across intelligence, interfaces, and insights.</h2>
          </div>
          <div className="card-grid skills-grid">
            {skills.map(({ title, description, items, icon: Icon }) => (
              <article className="glass-card interactive-card" key={title}>
                <div className="card-icon">
                  <Icon size={22} />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <ul>
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section" id="experience">
          <div className="section-heading">
            <p className="eyebrow">Experience</p>
            <h2>Academic, independent, and portfolio-driven progress.</h2>
          </div>
          <div className="timeline">
            {experience.map((entry) => (
              <article className="glass-card timeline-card" key={entry.title}>
                <div className="timeline-meta">
                  <span>{entry.period}</span>
                  <strong>{entry.context}</strong>
                </div>
                <div>
                  <h3>{entry.title}</h3>
                  <p>{entry.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section" id="projects">
          <div className="section-heading">
            <p className="eyebrow">Projects</p>
            <h2>Featured work crafted for AI/ML internship applications.</h2>
          </div>
          <div className="card-grid project-grid">
            {projects.map(({ title, description, stack, icon: Icon }) => (
              <article className="glass-card project-card" key={title}>
                <div className="card-icon accent-icon">
                  <Icon size={22} />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="tag-row">
                  {stack.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section dual-section">
          <div id="certifications">
            <div className="section-heading left">
              <p className="eyebrow">Certifications</p>
              <h2>Continuous learning that supports applied execution.</h2>
            </div>
            <div className="stacked-cards">
              {certifications.map((certification) => (
                <article className="glass-card info-card" key={certification.title}>
                  <Award size={20} />
                  <div>
                    <h3>{certification.title}</h3>
                    <p>{certification.issuer}</p>
                    <span>{certification.status}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div id="research-interests">
            <div className="section-heading left">
              <p className="eyebrow">Research Interests</p>
              <h2>Topics that shape the next layer of exploration.</h2>
            </div>
            <div className="stacked-cards">
              {researchTopics.map(({ title, description, focus, icon: Icon }) => (
                <article className="glass-card info-card" key={title}>
                  <Icon size={20} />
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <span>{focus}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section contact-section panel" id="contact">
          <div className="section-heading">
            <p className="eyebrow">Contact</p>
            <h2>Open to AI, analytics, design, and web collaboration opportunities.</h2>
          </div>
          <div className="contact-layout">
            <article className="glass-card contact-summary">
              <h3>Let&apos;s build intelligent products with clear impact.</h3>
              <p>
                Majid is looking for AI/ML internships, product design collaborations, and
                frontend opportunities where intelligent systems and thoughtful user experiences
                come together.
              </p>
              <a className="primary-button" href="https://github.com/malikmajid8933-ship-it">
                View GitHub <ArrowRight size={18} />
              </a>
            </article>

            <div className="card-grid contact-grid" id="social-links">
              {contactCards.map(({ title, value, href, icon: Icon }) => (
                <a className="glass-card social-card" href={href} key={title}>
                  <Icon size={20} />
                  <div>
                    <h3>{title}</h3>
                    <p>{value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
