import { githubUser } from './content.js'

const readmes = new Map()

// Resolves to the README text, or null when the repo has none.
export function fetchReadme(repo) {
  if (!readmes.has(repo)) {
    readmes.set(
      repo,
      fetch(`https://raw.githubusercontent.com/${githubUser}/${repo}/HEAD/README.md`)
        .then((r) => (r.ok ? r.text() : null))
        .catch(() => null),
    )
  }
  return readmes.get(repo)
}
