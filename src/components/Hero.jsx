import resume from '../data/resume'

export default function Hero() {
  const { name, tagline, about, email, phone, github } = resume

  return (
    <section id="top" className="hero">
      <h1>{name}</h1>
      <p className="hero__tagline">{tagline}</p>
      <p className="hero__summary">{about[0]}</p>
      <div className="hero__actions">
        <a href={`mailto:${email}`}>Email me</a>
        <a href={github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href={`tel:${phone}`}>Call me</a>
      </div>
    </section>
  )
}
