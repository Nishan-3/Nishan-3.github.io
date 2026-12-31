import { useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navigation, site } from '../content/site'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const close = () => setOpen(false)

  return (
    <header className="site-header">
      <nav
        className="container nav"
        aria-label="Main navigation"
        onKeyDown={event => {
          if (event.key === 'Escape' && open) {
            close()
            toggle.current?.focus()
          }
        }}
        onBlur={event => {
          // Only when focus lands elsewhere: a null target can be a tap on a menu link.
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close()
        }}
      >
        <a className="brand" href={site.homeUrl} onClick={close}>{site.name}</a>
        <button ref={toggle} className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />} Menu
        </button>
        <div className="nav-links" id="site-nav" data-open={open}>
          {navigation.map(link => <a key={link.href} href={link.href} onClick={close}>{link.label}</a>)}
        </div>
      </nav>
    </header>
  )
}
