import { useEffect, useState } from 'react'
import { ArrowUpRight, Image, Maximize2 } from 'lucide-react'
import type { Project } from '../data'

export default function ProjectMedia({
  project,
  onExpand,
}: {
  project: Project
  onExpand?: () => void
}) {
  const [imageIndex, setImageIndex] = useState(0)
  useEffect(() => setImageIndex(0), [project.id])
  const screenshot = project.screenshots[imageIndex]
  return (
    <div className="project-media">
      <div className="media-toolbar">
        <span className="media-preview-label">
          <Image size={14} />
          Preview proyek
        </span>
        {onExpand && (
          <button
            type="button"
            className="media-expand"
            aria-label={`Perbesar preview ${project.name}`}
            onClick={onExpand}
          >
            <Maximize2 size={16} />
          </button>
        )}
      </div>
      <div className="media-panel">
        {screenshot ? (
          <div className="screenshot-view">
            <div className="screenshot-address mono">
              <span className="browser-lights" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span>
                {project.link
                  ? new URL(project.link).hostname
                  : `${project.name} / ${screenshot.label}`}
              </span>
              <ArrowUpRight size={12} />
            </div>
            <div className="screenshot-image-wrap">
              <img
                src={screenshot.src}
                alt={screenshot.alt}
                loading="lazy"
                decoding="async"
                width={1440}
                height={900}
              />
            </div>
            <div className="screenshot-footer">
              <span className="mono">
                {screenshot.caption ?? 'PREVIEW WEBSITE'}
              </span>
              {project.screenshots.length > 1 && (
                <div aria-label="Pilih screenshot">
                  {project.screenshots.map((item, index) => (
                    <button
                      type="button"
                      aria-pressed={imageIndex === index}
                      onClick={() => setImageIndex(index)}
                      key={item.src}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="project-preview-empty">Preview belum tersedia.</div>
        )}
      </div>
    </div>
  )
}
