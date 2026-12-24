import { Moon, Share2, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export default function Controls() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  const [copied, setCopied] = useState(false)
  const manual = useRef(null)
  const timer = useRef(null)
  const url = new URL(import.meta.env.BASE_URL, location.origin).href

  useEffect(() => () => clearTimeout(timer.current), [])

  function toggleTheme() {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    setDark(!dark)
    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch { /* The active tab can still switch themes when storage is blocked. */ }
  }

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, url })
        return
      } catch (error) {
        if (error.name === 'AbortError') return
      }
    }
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2600)
    } catch {
      manual.current.showModal()
      manual.current.querySelector('input').select()
    }
  }

  return (
    <>
      <button type="button" className="icon-button" aria-label={'Switch to ' + (dark ? 'light' : 'dark') + ' mode'} onClick={toggleTheme}>
        {dark ? <Sun /> : <Moon />}
      </button>
      <button type="button" className="button share" onClick={share}><Share2 />Share profile</button>
      <div className="feedback" role="status">{copied && 'Profile link copied'}</div>
      <dialog className="panel" ref={manual} aria-labelledby="copy-heading">
        <form method="dialog" className="flex items-center justify-between mb-4">
          <h2 className="mb-0" id="copy-heading">Copy profile link</h2>
          <button className="icon-button" aria-label="Close"><X /></button>
        </form>
        <input className="w-full p-2 rounded-md" aria-label="Profile link" value={url} readOnly onFocus={e => e.target.select()} />
      </dialog>
    </>
  )
}
