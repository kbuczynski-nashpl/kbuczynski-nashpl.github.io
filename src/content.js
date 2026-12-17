export const githubUser = 'kbuczynski-nashpl'

export const profile = {
  name: 'Krzysztof Buczynski',
  role: 'PHP developer at BuildEmpire',
  location: 'Manchester, UK',
  avatar: `https://avatars.githubusercontent.com/${githubUser}?s=160`,
}

// `icon` is a skillicons.dev id; null draws the built-in X mark
export const links = [
  { label: 'GitHub', key: 'github', icon: 'github', href: `https://github.com/${githubUser}` },
  { label: 'LinkedIn', key: 'linkedin', icon: 'linkedin', href: 'https://www.linkedin.com/in/krzysztof-buczynski-59008b152' },
  { label: 'X', key: 'x', icon: null, href: 'https://x.com/NashPL' },
  { label: 'Discord', key: 'discord', icon: 'discord', href: 'https://discord.com/users/241311218399182849' },
  { label: 'Email', key: 'email', icon: 'gmail', href: 'mailto:nash25pl@gmail.com' },
]

export const stack = {
  platforms: ['Totara', 'Moodle'],
  languages: ['PHP', 'Python', 'Lua', 'TypeScript', 'JavaScript', 'HTML', 'Sass'],
  backend: ['Laravel', 'Node.js', 'Express', 'discord.js'],
  frontend: ['Vue', 'Angular', 'React', 'Tailwind', 'Bootstrap', 'Vite'],
  data: ['PostgreSQL', 'Redis', 'SQLite'],
  devops: ['Docker', 'GitHub Actions'],
}

// Names in stack.yml that get an icon next to them.
export const stackIcons = {
  PHP: 'php', Python: 'py', Lua: 'lua', TypeScript: 'ts', JavaScript: 'js', HTML: 'html', Sass: 'sass',
  Laravel: 'laravel', 'Node.js': 'nodejs', Express: 'express', 'discord.js': 'discordjs',
  Vue: 'vue', Angular: 'angular', React: 'react', Tailwind: 'tailwind', Bootstrap: 'bootstrap',
  Vite: 'vite', PostgreSQL: 'postgres', Redis: 'redis', SQLite: 'sqlite', Docker: 'docker',
  'GitHub Actions': 'githubactions',
}

// Side projects shown in example-endeavours/, in this order.
//   slug:       file name in the tree (example-endeavours/<slug>.md)
//   the full write-up is src/endeavours/<slug>.md, shown under these details
//   repo:       name of a public repo on your GitHub, to link it and show its README;
//               leave it out for private work
//   url:        optional link to a live site, bot invite, addon page…
export const projects = [
  {
    slug: 'jadzia-ui',
    name: 'JadziaUI',
    summary:
      'A quality-of-life addon for World of Warcraft Retail: trackers, combat helpers and UI tweaks, each one a module you can switch on, style and move.',
    tech: ['Lua', 'WoW API', 'LibSharedMedia-3.0'],
    status: '2.1 released, 2.2 in development',
  },
  {
    slug: 'wow-forever-market',
    name: 'WoW Forever Market',
    summary:
      'A Laravel dashboard that turns the auction house and gold data saved by my addon into prices, sales history and stats.',
    tech: ['PHP', 'Laravel', 'Inertia', 'Vue', 'Tailwind', 'PostgreSQL', 'Redis', 'Chart.js'],
    status: 'In progress',
  },
  {
    slug: 'wowaudit-discord-bot',
    name: 'WoWAudit Discord bot',
    summary: 'A Discord bot for my WoW team that answers crafting questions using WoWAudit data.',
    tech: ['Python', 'discord.py', 'aiohttp', 'Docker', 'GitHub Actions'],
    status: 'In use',
  },
  {
    slug: 'xbox-controller-emulator',
    name: 'Xbox controller emulator',
    summary:
      'Plays input macros on a Nintendo Switch 2 by making a PC’s Bluetooth dongle act as an Xbox Wireless Controller.',
    tech: ['Python', 'BlueZ', 'D-Bus', 'WSL2'],
    status: 'Version 1.0, working',
  },
]
