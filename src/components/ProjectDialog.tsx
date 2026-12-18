import { useEffect, useRef } from 'react'
import { ArrowUpRight, Check, Github, X } from 'lucide-react'
import type { Project } from '../data'
import ProjectMedia from './ProjectMedia'

export default function ProjectDialog({
  project,
  onClose,
}: {
  project: Project | null
  onClose: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    if (!dialog || !project) return
    const previousFocus = document.activeElement as HTMLElement | null
    const originalOverflow = document.body.style.overflow
    dialog.showModal()
    dialog.scrollTop = 0
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = originalOverflow
      if (previousFocus?.isConnected)
        previousFocus.focus({ preventScroll: true })
    }
  }, [project])
  return (
    <dialog
      ref={ref}
      className="project-dialog case-dialog is-brief"
      aria-labelledby="project-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return
        const b = event.currentTarget.getBoundingClientRect()
        if (
          event.clientX < b.left ||
          event.clientX > b.right ||
          event.clientY < b.top ||
          event.clientY > b.bottom
        )
          onClose()
      }}
      data-lenis-prevent
    >
      {project && (
        <>
          <div className="dialog-header">
            <span className="mono">PROJECT / {project.id}</span>
            <button
              type="button"
              className="icon-button"
              onClick={onClose}
              aria-label="Tutup detail proyek"
            >
              <X size={20} />
            </button>
          </div>
          <div className="case-intro">
            <p className="eyebrow">{project.label}</p>
            <h2 id="project-title">{project.name}</h2>
            <p>{project.context}</p>
            <div className="case-meta">
              <div>
                <span className="mono">PERAN SAYA</span>
                <strong>{project.role}</strong>
              </div>
              <div>
                <span className="mono">PERIODE</span>
                <strong>{project.period}</strong>
              </div>
            </div>
          </div>
          <div className="case-media">
            <ProjectMedia project={project} />
          </div>
          <div className="case-content">
            <div className="case-contributions brief-contributions">
              <div>
                <span className="eyebrow">KONTRIBUSI</span>
                <h3>Bagian yang saya kerjakan.</h3>
              </div>
              <ul>
                {project.contributions.map((item) => (
                  <li key={item}>
                    <Check size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="case-bottom">
              <div className="tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div>
                {project.repository && (
                  <a
                    className="text-link"
                    href={project.repository}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Github size={17} />
                    Repository
                    <ArrowUpRight size={17} />
                  </a>
                )}
                {project.link && (
                  <a
                    className="case-live"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Lihat website
                    <ArrowUpRight size={18} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </dialog>
  )
}
