import resume from '../data/resume'

export default function Education() {
  const { education } = resume

  return (
    <section id="education" className="section">
      <h2>Education</h2>
      <ol className="timeline">
        {education.map((entry) => (
          <li key={entry.school}>
            <span className="timeline__period">{entry.period}</span>
            <h3 className="timeline__school">{entry.school}</h3>
            <p className="timeline__degree">
              {entry.degree}
              {entry.score ? ` • ${entry.score}` : ''}
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}
