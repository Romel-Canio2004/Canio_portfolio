// src/types/portfolio.ts
export interface Project {
  id: string
  title: string
  description: string
  techStack: string[]
  githubUrl: string  // Make sure this is githubUrl, not repoUrl
  liveUrl?: string
  imageUrl?: string
}

export interface Certificate {
  id: string
  title: string
  description: string
  date: string
  link: string
  imageUrl: string
}

export interface ExperienceItem {
  id: string
  title: string
  company: string
  description: string
  date: string
  certificateUrl?: string
}

export interface ContactMessage {
  name: string
  email: string
  message: string
}

export interface SupabaseResponse {
  error?: string
  fallback?: boolean
}