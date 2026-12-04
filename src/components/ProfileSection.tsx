import type { Biodata } from '../types'

interface ProfileSectionProps {
  biodata: Biodata
  photo: string
}

export function ProfileSection({ biodata, photo }: ProfileSectionProps) {
  return (
    <section className="profile" id="home" aria-labelledby="profile-name">
      <div className="intro">
        <div className="portrait-wrap">
          <div className="portrait">
            <span className="portrait-initial" aria-hidden="true">
              {biodata.name.trim().charAt(0).toUpperCase()}
            </span>
            <img
              className="portrait-image"
              src={photo}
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
        <p className="role">
          {biodata.role} <span className="dot">·</span> {biodata.location}
        </p>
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
          {biodata.interests.map((interest) => (
            <li key={interest}>{interest}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
