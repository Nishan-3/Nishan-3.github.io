import { site } from '../content/site'

const year = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="container footer">
      <p>© {year} {site.name}</p>
      <a href="#main">Back to top</a>
    </footer>
  )
}
