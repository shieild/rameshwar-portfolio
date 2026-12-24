import { useState } from 'react'
import { ArrowUpRight, BriefcaseBusiness, CalendarDays, Download, FileText, Globe2, IdCard,
  Languages, MapPin, Medal, Send } from 'lucide-react'
import { SiGithub, SiLeetcode } from '@icons-pack/react-simple-icons'
import { profile } from './portfolio'

function LinkedIn() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M2 0h20a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2Zm1.6 9v11.5h3.5V9H3.6Zm1.75-5.7a2.05 2.05 0 1 0 0 4.1 2.05 2.05 0 0 0 0-4.1ZM9.4 9v11.5h3.5v-5.7c0-1.6.3-3.1 2.3-3.1 1.9 0 2 1.8 2 3.2v5.6h3.5V14c0-3.2-.7-5.3-4.1-5.3a3.8 3.8 0 0 0-3.6 2V9H9.4Z" />
    </svg>
  )
}

const networks = { GitHub: SiGithub, LinkedIn, LeetCode: SiLeetcode }

export function Hero() {
  const [failed, setFailed] = useState(false)
  const resumeURL = import.meta.env.BASE_URL + profile.resume
  return (
    <section className="hero panel" id="profile" aria-labelledby="name">
      <div className="portrait">
        {failed ? profile.initials : <img src={import.meta.env.BASE_URL + 'portrait.webp'} alt={profile.name}
          fetchPriority="high" width="420" height="420" onError={() => setFailed(true)} />}
      </div>
      <div className="intro">
        <h1 id="name">{profile.name}</h1>
        <p className="role">{profile.role} <span aria-hidden="true">•</span> {profile.study}</p>
        <div className="meta flex items-center flex-wrap">
          <span className="inline-flex items-center gap-1.5"><MapPin size={16} />{profile.location}</span>
          <span className="status">{profile.availability}</span>
        </div>
        <div className="actions flex items-center gap-3">
          <a className="button primary" href={profile.social.LinkedIn} target="_blank" rel="noopener noreferrer"
            aria-label="Contact me on LinkedIn"><Send />Contact me</a>
          <div className="resume inline-flex">
            <a className="button" href={resumeURL} target="_blank" rel="noopener" aria-label="View resume PDF">
              <FileText />Resume
            </a>
            <a className="button download" href={resumeURL} download={profile.resume} title="Download resume" aria-label="Download resume PDF">
              <Download />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Sidebar() {
  const facts = [
    [BriefcaseBusiness, 'Open to', profile.opportunities],
    [CalendarDays, 'Graduation', 'Class of ' + profile.education.end],
    [Medal, 'CGPA', profile.education.cgpa],
    [Languages, 'Languages', profile.languages.join(', ')],
  ]
  return (
    <aside aria-label="Recruiter information" className="stack">
      <section className="panel">
        <h2><IdCard />Quick info</h2>
        <dl>
          {facts.map(([Icon, label, value]) => (
            <div key={label} className="fact">
              <dt><Icon size={18} />{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="panel">
        <h2><Globe2 />Connect</h2>
        {Object.entries(profile.social).map(([name, url]) => {
          const Icon = networks[name] ?? Globe2
          return <a className="network flex items-center gap-3" href={url} key={name} target="_blank" rel="noopener noreferrer">
            <Icon size={20} aria-hidden="true" title="" />{name}<ArrowUpRight className="ml-auto" size={17} />
          </a>
        })}
      </section>
    </aside>
  )
}
