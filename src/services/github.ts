import type { Project } from '../types/portfolio'

interface GithubRepo {
  id: number
  name: string
  description: string | null
  language: string | null
  html_url: string
  homepage: string | null
  fork: boolean
  owner: {
    avatar_url: string
  }
}

const username = import.meta.env.VITE_GITHUB_USERNAME || ''
const token = import.meta.env.VITE_GITHUB_TOKEN || ''

export async function fetchGithubProjects(): Promise<Project[]> {
  if (!username) {
    return []
  }

  const apiUrl = `https://api.github.com/users/${username}/repos?sort=updated&per_page=12`
  const response = await fetch(apiUrl, {
    headers: token
      ? {
          Authorization: `Bearer ${token}`,
        }
      : undefined,
  })

  if (!response.ok) {
    return []
  }

  const data = (await response.json()) as GithubRepo[]
  return data
    .filter((repo) => !repo.fork)
    .map((repo) => ({
      id: String(repo.id),
      title: repo.name,
      description: repo.description || 'A beginner-friendly project built for learning and growth.',
      techStack: [repo.language || 'JavaScript'],
      githubUrl: repo.html_url, // Changed from repoUrl to githubUrl
      liveUrl: repo.homepage || undefined,
      imageUrl: repo.owner?.avatar_url || undefined,
    }))
}