import { ArrowUp, Award, CodeXml, FolderOpen, GraduationCap, UserRound } from 'lucide-react'
import Controls from './Controls'
import Header from './Header'
import { Hero, Sidebar } from './Profile'
import Projects, { Tags } from './Projects'
import { profile, skills, achievements } from './portfolio'

export default function App() {
  const education = profile.education
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <Header><Controls /></Header>
      <main className="shell">
        <Hero />
        <div className="layout">
          <div className="stack">
            <section className="panel" id="about">
              <h2><UserRound />About me</h2>
              <p>{profile.summary}</p>
            </section>
            <section className="panel" id="projects">
              <h2><FolderOpen />Projects</h2>
              <Projects />
            </section>
            <section className="panel" id="skills">
              <h2><CodeXml />Technical skills</h2>
              {Object.entries(skills).map(([category, items]) => (
                <div key={category} className="skill">
                  <h3>{category}</h3><Tags items={items} />
                </div>
              ))}
            </section>
            <section className="panel" id="education">
              <h2><GraduationCap />Education</h2>
              <h3>{education.degree}</h3>
              <p>{education.university}</p>
              <div className="flex flex-wrap gap-4 mt-3 text-sm font-medium">
                <span>{education.start} – {education.end}</span><span>CGPA {education.cgpa}</span>
              </div>
            </section>
            <section className="panel" id="achievements">
              <h2><Award />Achievements &amp; activities</h2>
              {achievements.map(({ title, text }) => (
                <article key={title} className="mt-5"><h3>{title}</h3><p>{text}</p></article>
              ))}
            </section>
          </div>
          <Sidebar />
        </div>
      </main>
      <footer className="shell flex items-center justify-between">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a className="inline-flex items-center gap-1" href="#profile">Back to top <ArrowUp size={16} /></a>
      </footer>
    </>
  )
}
