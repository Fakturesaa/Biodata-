import type { Biodata } from '../types'

interface SiteFooterProps {
  biodata: Biodata
}

export function SiteFooter({ biodata }: SiteFooterProps) {
  return (
    <footer className="footer">
      <span>Dibuat oleh Anif.</span>
      <span>{biodata.location}</span>
      <nav className="social-links" aria-label="Tautan sosial">
        {biodata.socialLinks.map((link) => (
          <a key={link.name} href={link.url} target="_blank" rel="noreferrer">
            {link.name} <span aria-hidden="true">↗</span>
          </a>
        ))}
      </nav>
    </footer>
  )
}
