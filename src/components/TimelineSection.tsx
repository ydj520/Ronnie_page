import type { TimelineEntry } from '../data/profile'

type TimelineSectionProps = {
  id: string
  title: string
  entries: TimelineEntry[]
  tone?: 'indigo' | 'magenta' | 'deep'
}

function TimelineSection({ id, title, entries, tone }: TimelineSectionProps) {
  return (
    <section
      className={tone ? `section section--${tone}` : 'section'}
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <div className="section__inner">
        <h2 className="section__title" id={`${id}-title`}>
          {title}
        </h2>
        <ol className="timeline">
          {entries.map((entry) => (
            <li className="timeline__item" key={`${entry.period}-${entry.title}`}>
              <p className="timeline__period">{entry.period}</p>
              <div className="timeline__body">
                <h3 className="timeline__title">{entry.title}</h3>
                <p className="timeline__detail">{entry.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default TimelineSection
