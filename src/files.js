import { profile, links, stack } from './content.js'
import workText from './pages/work.md?raw'

// Long write-ups for example-endeavours/, one Markdown file per project slug.
const writeUps = import.meta.glob('./endeavours/*.md', { query: '?raw', import: 'default', eager: true })

export const aboutPhp = () => {
  const width = Math.max(...links.map((l) => l.key.length)) + 2
  const contact = links
    .map((l) => `            ${`'${l.key}'`.padEnd(width)} => '${l.href}',`)
    .join('\n')
  return `<?php

namespace Manchester\\Developers;

/**
 * ${profile.name}
 * A PHP developer with a thirst for knowledge.
 */
final class KrzysztofBuczynski extends Developer
{
    public string $location = '${profile.location}';
    public string $company = 'BuildEmpire';

    // Mostly Totara and Moodle at work, plus Laravel.
    public array $focus = ['Totara', 'Moodle', 'Laravel'];

    public function contact(): array
    {
        return [
${contact}
        ];
    }
}
`
}

export const workMd = () => workText

export const stackYml = () =>
  '# Tools I use, grouped by area\n' +
  Object.entries(stack)
    .map(([area, tools]) => `${area}:\n${tools.map((t) => `  - ${t}`).join('\n')}`)
    .join('\n') +
  '\n'

const month = (iso) => new Date(iso).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })

const readmeBlock = (readme) => {
  if (readme === undefined) return '\n<!-- Loading README.md… -->\n'
  if (readme === null) return '\n<!-- This repository has no README.md -->\n'
  return '\n---\n\n' + readme.replace(/\r\n/g, '\n').trimEnd() + '\n'
}

// A side project from content.js; `repo` is the matching GitHub repo, if public.
export const projectMd = (project, repo, readme) => {
  const details = [
    project.tech?.length ? `- **Tech:** ${project.tech.join(', ')}` : null,
    project.status ? `- **Status:** ${project.status}` : null,
    project.url ? `- **Link:** [${project.url.replace(/^https?:\/\//, '')}](${project.url})` : null,
    repo ? `- **Repository:** [${repo.full_name}](${repo.html_url})` : '- **Repository:** private',
  ].filter(Boolean)
  const body = writeUps[`./endeavours/${project.slug}.md`]
  const text = [
    `# ${project.name}`,
    '',
    ...(project.summary ? [`> ${project.summary}`, ''] : []),
    ...details,
  ].join('\n') + '\n'
  const full = body ? `${text}\n${body.trimEnd()}\n` : text
  return repo ? full + readmeBlock(readme) : full
}
