import './Biodata.css'
import profilePhoto from './assets/img/pfp.png'
import { biodata } from './data'
import { ProfileSection } from './components/ProfileSection'
import { ProjectsSection, SkillsSection } from './components/PortfolioSections'
import { SiteFooter } from './components/SiteFooter'

function App() {
  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Beranda biodata">
          bio<span>.</span>
        </a>
        <span className="topbar-note">PROFIL PRIBADI <span>2026</span></span>
      </header>

      <ProfileSection biodata={biodata} photo={profilePhoto} />
      <SkillsSection biodata={biodata} />
      <ProjectsSection biodata={biodata} />
      <SiteFooter biodata={biodata} />
    </main>
  )
}

export default App