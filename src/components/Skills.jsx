import resume from '../data/resume'

export default function Skills() {
  const { skillGroups } = resume

  return (
    <section id="skills" className="section">
      <h2>Skills</h2>
      <div className="skills">
        {skillGroups.map(({ group, items }) => (
          <div key={group} className="skills__group">
            <h3>{group}</h3>
            <ul className="skills__list">
              {items.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
