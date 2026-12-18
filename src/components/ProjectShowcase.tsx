import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '../data'
import type { Project } from '../data'
import ProjectMedia from './ProjectMedia'

type Props = {
  onOpen: (project: Project) => void
  scrollTo: (position: number | string) => void
  motionEnabled: boolean
}

export default function ProjectShowcase({
  onOpen,
  scrollTo,
  motionEnabled,
}: Props) {
  const scope = useRef<HTMLDivElement>(null)
  const trigger = useRef<ScrollTrigger | null>(null)
  const [filter, setFilter] = useState('Semua')
  const [active, setActive] = useState(0)
  const [enhanced, setEnhanced] = useState(false)
  const visible = projects.filter(
    (project) => filter === 'Semua' || project.category === filter,
  )
  const safeActive = Math.min(active, visible.length - 1)
  const isPinned = enhanced && visible.length > 1
  const categories = [
    'Semua',
    ...new Set(projects.map((project) => project.category)),
  ]

  useEffect(() => {
    const query = window.matchMedia(
      '(min-width: 1000px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)',
    )
    const update = () => setEnhanced(query.matches && motionEnabled)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [motionEnabled])

  useLayoutEffect(() => {
    if (!isPinned || !scope.current) return
    const context = gsap.context(() => {
      const slides = gsap.utils.toArray<HTMLElement>(
        '.project-slide',
        scope.current,
      )
      gsap.set(slides.slice(1), { yPercent: 105 })
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: scope.current,
          start: 'top 100px',
          end: () => `+=${(slides.length - 1) * window.innerHeight * 0.8}`,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) =>
            setActive(Math.round(self.progress * (slides.length - 1))),
        },
      })
      slides.forEach((slide, index) => {
        if (index === 0) return
        timeline
          .to(
            slides[index - 1],
            { scale: 0.94, ease: 'none', duration: 1 },
            index - 1,
          )
          .to(slide, { yPercent: 0, ease: 'none', duration: 1 }, index - 1)
      })
      trigger.current = timeline.scrollTrigger ?? null
    }, scope)
    return () => {
      trigger.current = null
      context.revert()
    }
  }, [isPinned, filter])

  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(frame)
  }, [isPinned, filter])

  function navigate(index: number) {
    const next = Math.max(0, Math.min(visible.length - 1, index))
    const scrollTrigger = trigger.current
    if (scrollTrigger)
      scrollTo(
        scrollTrigger.start +
          (next / (visible.length - 1)) *
            (scrollTrigger.end - scrollTrigger.start) +
          1,
      )
    else scrollTo(`#project-${visible[next].id}`)
  }

  return (
    <div
      className={`project-showcase ${isPinned ? 'is-enhanced' : ''}`}
      ref={scope}
    >
      <div className="showcase-toolbar">
        <div className="project-filters" aria-label="Filter proyek">
          {categories.map((item) => (
            <button
              type="button"
              aria-pressed={filter === item}
              key={item}
              onClick={() => {
                setFilter(item)
                setActive(0)
              }}
            >
              {item}
              {item === 'Semua' && (
                <sup>{String(projects.length).padStart(2, '0')}</sup>
              )}
            </button>
          ))}
        </div>
        <span className="showcase-instruction mono">
          {isPinned
            ? 'SCROLL UNTUK MENJELAJAHI'
            : 'PILIH PROYEK, BACA CERITANYA'}
          <ArrowDown size={14} />
        </span>
      </div>
      <div className="project-stage">
        {visible.map((project, index) => (
          <article
            className={`project-slide project-${project.kind}`}
            key={project.id}
            id={`project-${project.id}`}
            aria-hidden={isPinned && safeActive !== index ? true : undefined}
            inert={isPinned && safeActive !== index}
          >
            <div className="project-story">
              <div className="project-file mono">
                <span>PROJECT / {project.id}</span>
                <span>{project.category}</span>
              </div>
              <p className="project-label mono">{project.label}</p>
              <h3>{project.name}</h3>
              <p className="project-role">{project.role}</p>
              <p className="project-description">{project.description}</p>
              <div className="tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <button
                className="text-link project-detail"
                type="button"
                onClick={() => onOpen(project)}
              >
                Detail proyek
                <ArrowUpRight size={20} />
              </button>
              <span className="project-watermark" aria-hidden="true">
                {project.id}
              </span>
            </div>
            <div className="project-art">
              <ProjectMedia
                project={project}
                onExpand={() => onOpen(project)}
              />
            </div>
          </article>
        ))}
      </div>
      {isPinned && (
        <div className="showcase-navigation">
          <div className="project-steps" aria-label="Navigasi proyek">
            {visible.map((project, index) => (
              <button
                type="button"
                key={project.id}
                aria-label={`Tampilkan ${project.name}`}
                aria-pressed={safeActive === index}
                onClick={() => navigate(index)}
              >
                <span className="mono">{project.id}</span>
                <span>{project.name}</span>
              </button>
            ))}
          </div>
          <div className="showcase-arrows">
            <button
              className="icon-button"
              type="button"
              aria-label="Proyek sebelumnya"
              disabled={safeActive === 0}
              onClick={() => navigate(safeActive - 1)}
            >
              <ChevronLeft size={20} />
            </button>
            <span className="mono" aria-live="polite">
              {String(safeActive + 1).padStart(2, '0')} /{' '}
              {String(visible.length).padStart(2, '0')}
            </span>
            <button
              className="icon-button"
              type="button"
              aria-label="Proyek berikutnya"
              disabled={safeActive === visible.length - 1}
              onClick={() => navigate(safeActive + 1)}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
