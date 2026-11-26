import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Section from './components/Section'
import Skills from './components/Skills'
import Education from './components/Education'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import resume from './data/resume'
import './App.css'

const currentYear = new Date().getFullYear()

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Section id="about" title="About Me">
          {resume.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Section>
        <Skills />
        <Education />
        <Projects />
        <Certifications />
      </main>
      <footer className="footer">
        <p>© {currentYear} {resume.name}. All rights reserved.</p>
      </footer>
    </>
  )
}
