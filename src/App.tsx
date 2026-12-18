import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import type { PointerEvent } from 'react'
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Asterisk,
  Github,
  Linkedin,
  Menu,
  Plus,
  X,
} from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { profile, toolkits } from './data'
import type { Project } from './data'
import ProjectDialog from './components/ProjectDialog'
import ProjectShowcase from './components/ProjectShowcase'
import Portrait from './components/Portrait'
import Namecard from './components/Namecard'
import Experience from './components/Experience'

gsap.registerPlugin(ScrollTrigger)

const navigation = [
  { id: 'work', label: 'Karya' },
  { id: 'about', label: 'Tentang' },
  { id: 'toolkit', label: 'Keahlian' },
]
const statement =
  'Saya membantu ide dan kebutuhan bisnis menjadi website yang jelas, terhubung, dan nyaman digunakan.'

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="fanndev, kembali ke atas">
      fann<span>dev</span>
      <i>.</i>
      <span className="brand-bracket">[ ]</span>
    </a>
  )
}
function SectionLabel({
  number,
  children,
}: {
  number: string
  children: React.ReactNode
}) {
  return (
    <p className="section-label mono">
      <span className="label-marker" />
      {number} / {children}
    </p>
  )
}

function MagneticLink({
  className = '',
  href,
  children,
}: {
  className?: string
  href: string
  children: React.ReactNode
}) {
  const ref = useRef<HTMLAnchorElement>(null)
  function move(event: PointerEvent<HTMLAnchorElement>) {
    if (
      event.pointerType !== 'mouse' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      event.currentTarget.closest('.motion-off')
    )
      return
    const box = event.currentTarget.getBoundingClientRect()
    gsap.to(event.currentTarget, {
      x: (event.clientX - box.left - box.width / 2) * 0.12,
      y: (event.clientY - box.top - box.height / 2) * 0.18,
      duration: 0.4,
      ease: 'power2.out',
      overwrite: true,
    })
  }
  return (
    <a
      ref={ref}
      className={className}
      href={href}
      target="_blank"
      rel="noreferrer"
      onPointerMove={move}
      onPointerLeave={() =>
        gsap.to(ref.current, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: 'elastic.out(1,.45)',
          overwrite: true,
        })
      }
    >
      {children}
    </a>
  )
}

function App() {
  const root = useRef<HTMLDivElement>(null)
  const lenis = useRef<Lenis | null>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [activeSection, setActiveSection] = useState('home')
  const [motionEnabled, setMotionEnabled] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  const scrollTo = useCallback((target: number | string) => {
    if (lenis.current)
      lenis.current.scrollTo(target, {
        offset: typeof target === 'string' ? -96 : 0,
        duration: 0.9,
      })
    else if (typeof target === 'string')
      document.querySelector(target)?.scrollIntoView({ block: 'start' })
    else window.scrollTo({ top: target })
  }, [])

  useEffect(() => {
    const media = gsap.matchMedia()
    if (motionEnabled)
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const smooth = new Lenis({
          duration: 1.05,
          anchors: true,
          smoothWheel: true,
        })
        lenis.current = smooth
        smooth.on('scroll', ScrollTrigger.update)
        const raf = (time: number) => smooth.raf(time * 1000)
        gsap.ticker.add(raf)
        return () => {
          gsap.ticker.remove(raf)
          smooth.destroy()
          lenis.current = null
        }
      })
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        }),
      { rootMargin: '-20% 0px -55% 0px' },
    )
    document
      .querySelectorAll('section[id]')
      .forEach((section) => observer.observe(section))
    return () => {
      media.revert()
      observer.disconnect()
    }
  }, [motionEnabled])

  useLayoutEffect(() => {
    if (!motionEnabled) return
    const media = gsap.matchMedia()
    media.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        desktop: '(min-width: 1000px) and (min-height: 680px)',
      },
      (context) => {
        const { motion, desktop } = context.conditions!
        if (!motion) return
        const scope = gsap.context(() => {
          gsap.from('.hero-line > span', {
            yPercent: 110,
            rotate: 3,
            duration: 1.15,
            stagger: 0.12,
            ease: 'power4.out',
            clearProps: 'all',
          })
          gsap.from('.hero-sculpture', {
            opacity: 0,
            duration: 1.6,
            ease: 'power3.out',
            clearProps: 'all',
          })
          gsap.from('.hero-eyebrow', {
            opacity: 0,
            y: 14,
            duration: 0.8,
            delay: 0.4,
            clearProps: 'all',
          })
          if (desktop) {
            const hero = gsap.timeline({
              scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: '+=85%',
                scrub: 1,
                pin: true,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            })
            hero
              .to(
                '.hero-lines',
                { yPercent: -13, opacity: 0.08, ease: 'none' },
                0,
              )
              .to(
                '.hero-sculpture',
                { xPercent: -25, scale: 1.15, ease: 'none' },
                0,
              )
              .to('.portrait-subject', { yPercent: -3, ease: 'none' }, 0)
              .to(
                '.portrait-glow',
                { scale: 1.12, opacity: 0.6, ease: 'none' },
                0,
              )
              .to('.hero-footer', { opacity: 0, y: 25, ease: 'none' }, 0)
              .fromTo(
                '.hero-endline',
                { opacity: 0, y: 25 },
                { opacity: 1, y: 0, ease: 'none' },
                0.5,
              )
          } else {
            gsap.to('.portrait-subject', {
              yPercent: -4,
              ease: 'none',
              scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 1,
              },
            })
          }
          gsap.fromTo(
            '.statement-word',
            { color: '#465047' },
            {
              color: '#eff3e9',
              stagger: 0.18,
              ease: 'none',
              scrollTrigger: {
                trigger: '.manifesto',
                start: 'top 65%',
                end: 'bottom 65%',
                scrub: 0.5,
              },
            },
          )
          gsap.fromTo(
            '.marquee-track',
            { xPercent: -10 },
            {
              xPercent: 5,
              ease: 'none',
              scrollTrigger: {
                trigger: '.motion-strip',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            },
          )
          gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) =>
            gsap.from(element, {
              y: 35,
              opacity: 0,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: element,
                start: 'top 90%',
                toggleActions: 'play none none reverse',
              },
            }),
          )
          gsap.from('.about-line', {
            y: 30,
            opacity: 0,
            stagger: 0.15,
            duration: 0.7,
            scrollTrigger: {
              trigger: '.experience-list',
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          })
          gsap.fromTo(
            '.footer-wordmark',
            { yPercent: 18 },
            {
              yPercent: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: '.site-footer',
                start: 'top bottom',
                end: 'bottom bottom',
                scrub: true,
              },
            },
          )
          gsap.to('.scroll-progress', {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: true,
            },
          })
        }, root)
        return () => scope.revert()
      },
    )
    let cancelled = false
    void document.fonts.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh()
    })
    return () => {
      cancelled = true
      media.revert()
    }
  }, [motionEnabled])

  useEffect(() => {
    if (selectedProject) lenis.current?.stop()
    else lenis.current?.start()
  }, [selectedProject])
  useEffect(() => {
    if (!menuOpen) return
    const escape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }
    const outside = (event: MouseEvent) => {
      if (!(event.target as Element).closest('.site-header')) setMenuOpen(false)
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', outside)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', outside)
    }
  }, [menuOpen])

  return (
    <div
      ref={root}
      className={motionEnabled ? undefined : 'motion-off'}
      onClickCapture={(event) => {
        if (!(event.target as Element).closest('a[href="#home"]')) return
        // A pinned hero moves with the viewport, so its bounds are not page top.
        event.preventDefault()
        event.stopPropagation()
        scrollTo(0)
        window.history.replaceState(null, '', '#home')
      }}
    >
      <a className="skip-link" href="#main">
        Langsung ke konten
      </a>
      <div className="scroll-progress" aria-hidden="true" />
      <header className="site-header">
        <div className="header-inner container">
          <Brand />
          <nav
            className={menuOpen ? 'main-nav is-open' : 'main-nav'}
            id="main-navigation"
            aria-label="Navigasi utama"
          >
            {navigation.map((item, index) => (
              <a
                href={`#${item.id}`}
                key={item.id}
                aria-current={
                  activeSection === item.id ? 'location' : undefined
                }
                onClick={() => setMenuOpen(false)}
              >
                <span className="mono">0{index + 1}</span>
                {item.label}
              </a>
            ))}
            <a
              className="nav-contact"
              href="#contact"
              onClick={() => setMenuOpen(false)}
            >
              Let's talk
              <ArrowUpRight size={17} />
            </a>
          </nav>
          <button
            type="button"
            className="icon-button menu-toggle"
            ref={menuButton}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            aria-label={menuOpen ? 'Tutup navigasi' : 'Buka navigasi'}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>
      <main id="main">
        <section id="home" className="hero">
          <div className="hero-grain" aria-hidden="true" />
          <div className="hero-radial" aria-hidden="true" />
          <div className="container hero-content">
            <Namecard motionEnabled={motionEnabled} />
            <div className="hero-eyebrow">
              <span className="mono">MOHAMAD IRFAN FADHLURRAHMAN</span>
              <span>
                <span className="signal-dot" /> OPEN TO OPPORTUNITIES
              </span>
            </div>
            <div className="hero-composition">
              <div className="hero-lines">
                <p className="hero-role mono">
                  WEB DEVELOPER / WORDPRESS · REACT · NEXT.JS
                </p>
                <h1 aria-label="Halo, saya Irfan.">
                  <span className="hero-line">
                    <span>HALO,</span>
                  </span>
                  <span className="hero-line outline-line">
                    <span>SAYA</span>
                  </span>
                  <span className="hero-line green-line">
                    <span>
                      IRFAN<span className="hero-period">.</span>
                    </span>
                  </span>
                </h1>
              </div>
              <div className="hero-sculpture">
                <Portrait />
              </div>
              <span className="hero-side-note mono">
                WEB DEVELOPMENT / MATARAM, INDONESIA
              </span>
            </div>
            <div className="hero-footer">
              <p>
                Website untuk kebutuhan nyata.
                <br />
                Dibangun dengan rasa ingin tahu.
              </p>
              <a className="hero-scroll mono" href="#work">
                <span className="scroll-circle">
                  <ArrowDown size={21} />
                </span>
                SCROLL TO DISCOVER
              </a>
              <a
                className="hero-social"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={18} />
                GitHub
                <ArrowUpRight size={16} />
              </a>
            </div>
            <p className="hero-endline" aria-hidden="true">
              Web yang berguna.
              <br />
              <span>Dibangun dengan karakter.</span>
            </p>
          </div>
        </section>

        <section className="manifesto container">
          <SectionLabel number="00">THE WAY I SEE IT</SectionLabel>
          <div className="manifesto-layout">
            <span className="manifesto-asterisk" aria-hidden="true">
              <Asterisk strokeWidth={1} size={95} />
            </span>
            <div>
              <h2 className="statement">
                {statement.split(' ').map((word, index) => (
                  <span className="statement-word" key={index}>
                    {word}{' '}
                  </span>
                ))}
              </h2>
              <p className="manifesto-note">
                Logika adalah fondasinya. Rasa ingin tahu membawa saya lebih
                jauh.
              </p>
            </div>
          </div>
        </section>
        <div className="motion-strip" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1, 2].map((index) => (
              <span key={index}>
                FUNCTION MEETS FEELING <Asterisk size={40} /> CODE MEETS CRAFT{' '}
                <Asterisk size={40} />
              </span>
            ))}
          </div>
        </div>

        <section id="work" className="work-section container">
          <div className="section-heading" data-reveal>
            <div>
              <SectionLabel number="01">A FEW THINGS I'VE BUILT</SectionLabel>
              <h2 className="display-heading">
                SELECTED
                <br />
                <span>WORK.</span>
                <sup>(04)</sup>
              </h2>
            </div>
            <p>
              Beberapa proyek yang saya kerjakan.
              <br />
              Kenali peran dan teknologi
              <br />
              yang saya gunakan di setiap proyek.
            </p>
          </div>
          <ProjectShowcase
            onOpen={setSelectedProject}
            scrollTo={scrollTo}
            motionEnabled={motionEnabled}
          />
          <a
            className="all-code text-link"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            <Github size={20} />
            Lihat eksplorasi lain di GitHub
            <ArrowUpRight size={22} />
          </a>
        </section>

        <section id="about" className="about-section container">
          <SectionLabel number="02">MORE THAN A JOB TITLE</SectionLabel>
          <div className="about-heading" data-reveal>
            <h2 className="display-heading">
              DEVELOPER.
              <br />
              EXPLORER.
              <br />
              <span>HUMAN.</span>
            </h2>
            <div className="about-intro">
              <img
                className="about-photo"
                src={profile.photo}
                alt="Foto Mohamad Irfan Fadhlurrahman"
                width={80}
                height={80}
                loading="lazy"
              />
              <p>
                Saya Irfan, biasa dikenal sebagai <strong>fanndev.</strong> Web
                Developer dan mahasiswa S1 Ilmu Komputer Universitas Bumigora,
                berbasis di Mataram, NTB.
              </p>
              <p>
                Sejak 2024, saya mengerjakan website UMKM dengan WordPress
                maupun kode. Saya juga mengembangkan antarmuka LMS, aplikasi
                React/Django, dan aplikasi mobile dengan REST API.
              </p>
            </div>
          </div>
          <div className="experience-list">
            <Experience />
          </div>
        </section>

        <section id="toolkit" className="toolkit-section">
          <div className="container toolkit-layout">
            <div className="toolkit-intro" data-reveal>
              <SectionLabel number="03">TOOLS OF THE TRADE</SectionLabel>
              <h2>
                Idenya dulu.
                <br />
                <span>Alatnya menyusul.</span>
              </h2>
              <p>
                Saya memilih teknologi sesuai masalahnya. Ini beberapa yang
                menemani prosesnya.
              </p>
              <Asterisk size={75} strokeWidth={1} aria-hidden="true" />
            </div>
            <div className="toolkit-accordions">
              {toolkits.map((kit, index) => (
                <details
                  className="toolkit-item"
                  onToggle={() => ScrollTrigger.refresh()}
                  key={kit.name}
                  name="toolkit"
                  open={index === 0 ? true : undefined}
                >
                  <summary>
                    <span className="mono">0{index + 1}</span>
                    <h3>{kit.name}</h3>
                    <Plus size={22} />
                  </summary>
                  <div className="toolkit-detail">
                    <p>{kit.summary}</p>
                    <div className="toolkit-tags">
                      {kit.tools.map((tool) => (
                        <span key={tool}>{tool}</span>
                      ))}
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section container">
          <div className="contact-top">
            <SectionLabel number="04">
              GOOD THINGS START WITH A CONVERSATION
            </SectionLabel>
            <span className="contact-status">
              <span className="signal-dot" />
              Available for opportunities
            </span>
          </div>
          <div className="contact-layout" data-reveal>
            <h2>
              LET'S
              <br />
              <span>BUILD.</span>
            </h2>
            <div className="contact-aside">
              <p>
                Punya ide yang ingin diwujudkan?
                <br />
                Atau tim yang membutuhkan
                <br />
                sudut pandang baru?
              </p>
              <MagneticLink
                href={`mailto:${profile.email}`}
                className="contact-orb"
              >
                <ArrowUpRight size={45} strokeWidth={1.4} />
                <span>LET'S TALK</span>
              </MagneticLink>
            </div>
          </div>
          <div className="contact-bottom">
            <span>
              Terbuka untuk posisi Web Developer, WordPress Developer, dan
              kolaborasi proyek.
            </span>
            <div>
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={18} />
                GitHub
                <ArrowUpRight size={16} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={18} />
                LinkedIn
                <ArrowUpRight size={16} />
              </a>
              <a className="contact-email" href={`mailto:${profile.email}`}>
                Email
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-meta">
          <span className="mono">© {new Date().getFullYear()} FANNDEV</span>
          <button
            className="motion-toggle"
            type="button"
            aria-label={
              motionEnabled ? 'Nonaktifkan animasi' : 'Aktifkan animasi'
            }
            aria-pressed={motionEnabled}
            onClick={() => setMotionEnabled((value) => !value)}
          >
            <span aria-hidden="true" />
            MOTION {motionEnabled ? 'ON' : 'OFF'}
          </button>
          <a href="#home">
            BACK TO TOP
            <ArrowUp size={16} />
          </a>
        </div>
        <div className="footer-wordmark" aria-hidden="true">
          fanndev<span>.</span>
        </div>
      </footer>
      <ProjectDialog
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  )
}
export default App
