export type BiodataDetail = {
  label: string
  value: string
}

export type Interest = string

export type Skill = {
  name: string
  note: string
}

export type Project = {
  name: string
  description: string
  tags: string[]
  image: string
  imageAlt: string
}

export type SocialLink = {
  name: string
  url: string
}

export type Biodata = {
  name: string
  role: string
  location: string
  description: string
  email: string
  details: BiodataDetail[]
  interests: Interest[]
  skills: Skill[]
  projects: Project[]
  socialLinks: SocialLink[]
}
