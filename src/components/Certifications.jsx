import resume from '../data/resume'

export default function Certifications() {
  const { certifications } = resume

  return (
    <section id="certifications" className="section">
      <h2>Certifications & Trainings</h2>
      <ul className="plain-list">
        {certifications.map((certification) => (
          <li key={certification.name}>
            <strong>{certification.name}</strong>
            <span>{certification.detail}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
