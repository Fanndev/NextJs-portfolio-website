import { ArrowUpRight, Check, GraduationCap, Trophy } from 'lucide-react'
import { experiences, education, award } from '../data'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function Experience() {
  return (
    <div className="career-journal">
      <div className="career-header">
        <div>
          <p className="eyebrow">THE EXPERIENCE SO FAR</p>
          <h3>
            Belajar. Membangun.
            <br />
            <span>Terus berkembang.</span>
          </h3>
        </div>
        <span className="career-years mono">
          2022 <span>→</span> SEKARANG
        </span>
      </div>
      <div className="career-timeline">
        {experiences.map((item, index) => (
          <details
            className="career-entry about-line"
            key={item.id}
            open={index === 0 ? true : undefined}
            onToggle={() => ScrollTrigger.refresh()}
          >
            <summary>
              <span className="career-index mono">0{index + 1}</span>
              <div className="career-main">
                <span className="career-period mono">{item.period}</span>
                <h4>{item.role}</h4>
                <p>{item.organization}</p>
              </div>
              <span className="career-type">{item.type}</span>
              <span className="career-expand" aria-hidden="true">
                +
              </span>
            </summary>
            <div className="career-body">
              <p>{item.summary}</p>
              {item.highlights.length > 0 && (
                <ul>
                  {item.highlights.map((text) => (
                    <li key={text}>
                      <Check size={15} />
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
              )}
              <div className="career-bottom">
                <div className="tags">
                  {item.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-link"
                  >
                    Lihat platform
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </div>
          </details>
        ))}
      </div>
      <div className="career-foundation">
        <article>
          <GraduationCap size={24} />
          <div>
            <span className="eyebrow">EDUCATION / {education.period}</span>
            <h4>{education.university}</h4>
            <p>
              {education.degree} · {education.track}
            </p>
            <span className="education-note">{education.note}</span>
          </div>
          <div className="education-gpa">
            <strong>{education.gpa}</strong>
            <span className="mono">IPK / 4,00</span>
          </div>
        </article>
        <article>
          <Trophy size={24} />
          <div>
            <span className="eyebrow">RECOGNITION / {award.year}</span>
            <h4>{award.title}</h4>
            <p>Fondasi awal di pengembangan web.</p>
          </div>
        </article>
      </div>
    </div>
  )
}
