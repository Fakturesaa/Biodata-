import './Biodata.css'
import profilePhoto from './assets/img/pfp.png'

type Biodata = {
  name: string
  role: string
  location: string
  description: string
  email: string
  details: { label: string; value: string }[]
  interests: string[]
  skills: { name: string; note: string }[]
  projects: { name: string; description: string; tags: string[]; image: string; imageAlt: string }[]
  socialLinks: { name: string; url: string }[]
}

const biodata: Biodata = {
  name: 'Anif Fakturesa',
  role: 'Pelajar',
  location: 'Blitar, Indonesia',
  description:
    'Saya senang belajar hal baru, mencoba ide kreatif, dan mengembangkan kemampuan setiap hari.',
  email: 'fakturesaa@gmial.com',
  details: [
    { label: 'Nama lengkap', value: 'Anif Fakturesa Ravael' },
    { label: 'Asal', value: 'Blitar, Jawa Timur, Indonesia' },
    { label: 'Pendidikan', value: 'SMK PGRI Wlingi' },
  ],
  interests: ['Musik', 'Coding', 'Teknologi'],
  skills: [
    { name: 'PHP', note: 'Backend' },
    { name: 'SQL', note: 'Database' },
    { name: 'AI', note: 'Tools & Exploration' },
    { name: 'Laravel', note: 'Backend' },
    { name: 'React', note: 'Frontend' },
    { name: 'TypeScript', note: 'Frontend' },
  ],
  projects: [
    {
      name: 'Inventaris Barang',
      description:
        'Aplikasi manajemen inventaris barang untuk memudahkan pencatatan, pengelolaan, dan pemantauan stok secara terstruktur.',
      tags: ['WEB APP', 'BOOTSTRAP', 'DASHBOARD'],
      image: 'https://portofolio-three-kappa-73.vercel.app/Project1.png',
      imageAlt: 'Tampilan dashboard aplikasi Inventaris Barang',
    },
    {
      name: 'Hoax Guard',
      description:
        'Website untuk memeriksa hoaks melalui teks, tautan, atau gambar. Dibuat dengan bantuan AI Studio.',
      tags: ['PUBLIC', 'AI STUDIO'],
      image: 'https://portofolio-three-kappa-73.vercel.app/Project2.jpg',
      imageAlt: 'Tampilan halaman analisis Hoax Guard',
    },
    {
      name: 'Website Kelas',
      description:
        'Website kelas XIRPL1 yang dibuat bersama teman, dengan halaman Home, Gallery, Information, Members, dan Chat.',
      tags: ['WEB APP', 'SCHOOL'],
      image: 'https://portofolio-three-kappa-73.vercel.app/Project3.jpg',
      imageAlt: 'Halaman utama website kelas XIRPL1',
    },
  ],
  socialLinks: [
    { name: 'GitHub', url: 'https://github.com/Fakturesaa' },
    { name: 'Instagram', url: 'https://instagram.com/fakturesaa' },
  ],
}

function App() {
  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Beranda biodata">
          bio<span>.</span>
        </a>
        <span className="topbar-note">PROFIL PRIBADI <span>2026</span></span>
      </header>

      <section className="profile" id="home" aria-labelledby="profile-name">
        <div className="intro">
          <div className="portrait-wrap">
            <div className="portrait">
              <span className="portrait-initial" aria-hidden="true">
                {biodata.name.trim().charAt(0).toUpperCase()}
              </span>
              <img
                className="portrait-image"
                src={profilePhoto}
                alt={`Foto profil ${biodata.name}`}
                onError={(event) => {
                  event.currentTarget.hidden = true
                }}
              />
            </div>
            <span className="portrait-mark" aria-hidden="true">✳</span>
          </div>
          <p className="eyebrow">HALO, SENANG BERTEMU</p>
          <h1 id="profile-name">{biodata.name}<span>.</span></h1>
          <p className="role">{biodata.role} <span className="dot">·</span> {biodata.location}</p>
          <p className="bio-copy">{biodata.description}</p>
          <a className="contact-link" href={`mailto:${biodata.email}`}>
            <span aria-hidden="true">↗</span> Hubungi saya
          </a>
        </div>

        <div className="details-column">
          <div className="section-heading">
            <span className="section-number">01</span>
            <h2>Tentang saya</h2>
          </div>
          <dl className="details-list">
            {biodata.details.map((item) => (
              <div className="detail-row" key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>

          <div className="section-heading interest-heading">
            <span className="section-number">02</span>
            <h2>Hal yang saya suka</h2>
          </div>
          <ul className="interest-list">
            {biodata.interests.map((interest) => <li key={interest}>{interest}</li>)}
          </ul>
        </div>
      </section>

      <section className="portfolio-section" aria-labelledby="skills-title">
        <div className="section-heading">
          <span className="section-number">03</span>
          <h2 id="skills-title">Keahlian yang sedang saya pelajari</h2>
        </div>
        <ul className="skills-list">
          {biodata.skills.map((skill) => (
            <li className="skill-item" key={skill.name}>
              <span className="skill-name">{skill.name}</span>
              <span className="skill-note">{skill.note}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="portfolio-section projects-section" aria-labelledby="projects-title">
        <div className="section-heading">
          <span className="section-number">04</span>
          <h2 id="projects-title">Proyek pilihan</h2>
        </div>
        <div className="projects-grid">
          {biodata.projects.map((project) => (
            <article className="project-card" key={project.name}>
              <img className="project-image" src={project.image} alt={project.imageAlt} />
              <div className="project-card-content">
                <ul className="project-tags" aria-label={`Kategori ${project.name}`}>
                  {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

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
    </main>
  )
}

export default App