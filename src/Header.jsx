import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { profile } from './portfolio'

const sections = ['About', 'Projects', 'Skills', 'Education', 'Achievements']

export default function Header({ children }) {
  const [active, setActive] = useState('About')
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const nav = useRef(null)

  useEffect(() => {
    if (open) nav.current.querySelector('a').focus({ preventScroll: true })
  }, [open])

  useEffect(() => {
    const targets = sections.map(label => document.getElementById(label.toLowerCase()))
    function trackSection() {
      const nearEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3
      const index = targets.findLastIndex(el => el.getBoundingClientRect().top <= 130)
      const hash = location.hash.slice(1)
      const linked = targets.find(el => el.id === hash && el.getBoundingClientRect().top >= 65)
      setActive(nearEnd ? sections[targets.indexOf(linked)] || 'Achievements' : sections[Math.max(0, index)])
    }
    trackSection()
    window.addEventListener('scroll', trackSection, { passive: true })
    window.addEventListener('hashchange', trackSection)
    window.addEventListener('resize', trackSection)
    return () => {
      window.removeEventListener('scroll', trackSection)
      window.removeEventListener('hashchange', trackSection)
      window.removeEventListener('resize', trackSection)
    }
  }, [])

  return (
    <header className="topbar" onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }} onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        toggle.current.focus()
      }
    }}>
      <div className="shell flex items-center justify-between">
        <a className="brand" aria-label={profile.initials + ". Back to profile"} href="#profile" onClick={() => setOpen(false)}>
          {profile.initials}<span>.</span>
        </a>
        <nav ref={nav} id="sections" className={open ? 'expanded' : ''} aria-label="Portfolio">
          {sections.map(label => (
            <a key={label} href={'#' + label.toLowerCase()} aria-current={active === label ? 'location' : undefined}
              onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2.5">
          {children}
          <button className="icon-button menu" ref={toggle} aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open} aria-controls="sections" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
