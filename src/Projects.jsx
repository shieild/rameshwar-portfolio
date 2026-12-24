import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { SiGithub } from '@icons-pack/react-simple-icons'
import { projects } from './portfolio'

export function Tags({ items }) {
  return <ul className="tags flex flex-wrap gap-1.5">
    {items.map(item => <li key={item}>{item}</li>)}
  </ul>
}

export default function Projects() {
  return projects.map(project => (
    <article className="project" key={project.name}>
      <img src={import.meta.env.BASE_URL + project.image + '.webp'} width="400" height="400" loading="lazy" alt="" />
      <div>
        <h3>{project.name}{project.subtitle && ' – ' + project.subtitle}</h3>
        {project.status && <span className="progress">{project.status}</span>}
        <p>{project.description}</p>
        <Tags items={project.stack} />
        <div className="links flex flex-wrap items-center gap-x-5 gap-y-1">
          {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer"
            aria-label={'Live demo of ' + project.name}>Live demo <ArrowUpRight size={16} /></a>}
          {project.source && <a href={project.source} target="_blank" rel="noopener noreferrer"
            aria-label={project.name + ' source code'}><SiGithub size={15} title="" /> Source code</a>}
          <details>
            <summary>Details <ChevronDown size={14} /></summary>
            <p>{project.detail}</p>
          </details>
        </div>
      </div>
    </article>
  ))
}
