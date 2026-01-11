export interface Profile {
  name: string
  role: string
  company: string
  description: string
}

export interface Skill {
  category: string
  items: string[]
}

export interface Experience {
  title: string
  company: string
  duration: string
  points: string[]
}
