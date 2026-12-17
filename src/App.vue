<script setup>
import { ref, reactive, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import CodeView from './components/CodeView.vue'
import MarkdownView from './components/MarkdownView.vue'
import { githubUser, profile, links, stackIcons, projects } from './content.js'
import { aboutPhp, workMd, stackYml, projectMd } from './files.js'
import { fetchReadme } from './github.js'

const ROOT = 'krzysztof'
const HOME = 'about.php'
const LANG_NAME = { php: 'PHP', md: 'Markdown', yaml: 'YAML' }

// ---- theme --------------------------------------------------------------
const theme = ref(document.documentElement.dataset.theme || 'dark')
function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  document.documentElement.dataset.theme = theme.value
  localStorage.setItem('theme', theme.value)
}

// ---- GitHub -------------------------------------------------------------
const readmes = reactive({}) // repo name -> undefined (loading) | null | text

// ---- files --------------------------------------------------------------
const staticFiles = {
  'about.php': { lang: 'php', text: aboutPhp() },
  'work.md': { lang: 'md', text: workMd() },
  'stack.yml': { lang: 'yaml', text: stackYml(), icons: stackIcons },
}

const PROJECTS_DIR = 'example-endeavours'
const projectPath = (p) => `${PROJECTS_DIR}/${p.slug}.md`

// The public GitHub repo (if any) whose README a path shows.
const readmeRepoFor = (path) => projects.find((p) => projectPath(p) === path)?.repo || null

function fileFor(path) {
  if (staticFiles[path]) return { path, ...staticFiles[path] }
  const project = projects.find((p) => projectPath(p) === path)
  if (project) {
    const repo = project.repo && {
      full_name: `${githubUser}/${project.repo}`,
      html_url: `https://github.com/${githubUser}/${project.repo}`,
    }
    return { path, lang: 'md', text: projectMd(project, repo, readmes[project.repo]), live: !!repo }
  }
  return null
}

const projectsOpen = ref(true)

const ext = (path) => path.split('.').pop()
const base = (path) => path.split('/').pop()

// ---- tabs and routing ---------------------------------------------------
const current = ref(HOME)
// One tab only: opening a file replaces whatever was open.
const tabs = computed(() => (current.value ? [current.value] : []))
const activeLine = ref(0)

// Markdown files open rendered; the switch shows the source. The choice is remembered.
const mdView = ref(localStorage.getItem('mdView') === 'source' ? 'source' : 'preview')
function setMdView(view) {
  mdView.value = view
  localStorage.setItem('mdView', view)
}
const previewing = computed(() => file.value?.lang === 'md' && mdView.value === 'preview')
const drawerOpen = ref(false)

const file = computed(() => (current.value ? fileFor(current.value) : null))

function onKey(e) {
  if (e.key === 'Escape' && drawerOpen.value) drawerOpen.value = false
}

function readHash() {
  const path = decodeURIComponent(location.hash.slice(1)) || HOME
  current.value = path
}

function closeTab() {
  current.value = null
  history.replaceState(null, '', location.pathname)
}

watch(current, (path) => {
  activeLine.value = 0
  document.title = path ? `${base(path)} · ${profile.name}` : profile.name
  const repo = readmeRepoFor(path)
  if (repo && !(repo in readmes)) {
    readmes[repo] = undefined
    fetchReadme(repo).then((text) => { readmes[repo] = text })
  }
  document.querySelector('.scroller')?.scrollTo(0, 0)
})

onMounted(async () => {
  readHash()
  window.addEventListener('hashchange', readHash)
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  window.removeEventListener('hashchange', readHash)
  window.removeEventListener('keydown', onKey)
})

const crumbs = computed(() => (current.value ? [ROOT, ...current.value.split('/')] : []))
const lineCount = computed(() => (file.value ? file.value.text.trimEnd().split('\n').length : 0))
</script>

<template>
  <div class="window">
    <header class="titlebar">
      <button
        class="files-btn"
        :aria-expanded="drawerOpen"
        aria-controls="explorer"
        @click="drawerOpen = !drawerOpen"
      >
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" stroke-width="1.5" fill="none" /></svg>
        Files
      </button>
      <span class="title">{{ profile.name }}<span class="title-file" v-if="current"> / {{ base(current) }}</span></span>
      <button class="theme-btn" :aria-label="`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`" @click="toggleTheme">
        <svg v-if="theme === 'dark'" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><circle cx="8" cy="8" r="3.2" fill="currentColor" /><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6 13 13M3 13l1.4-1.4M11.6 4.4 13 3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" /></svg>
        <svg v-else viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M13.5 9.6A5.8 5.8 0 0 1 6.4 2.5a5.8 5.8 0 1 0 7.1 7.1Z" fill="currentColor" /></svg>
        <span>{{ theme === 'dark' ? 'Light' : 'Dark' }}</span>
      </button>
    </header>

    <div class="body">
      <aside id="explorer" class="explorer" :class="{ open: drawerOpen }">
        <section class="profile" aria-label="Profile">
          <img class="avatar" :src="profile.avatar" alt="" width="56" height="56" />
          <div>
            <h1>{{ profile.name }}</h1>
            <p>{{ profile.role }}</p>
            <p class="loc">{{ profile.location }}</p>
          </div>
          <ul class="socials">
            <li v-for="l in links" :key="l.key">
              <a :href="l.href" :title="l.label">
                <img v-if="l.icon" :src="`https://skillicons.dev/icons?i=${l.icon}&theme=dark`" :alt="l.label" width="28" height="28" />
                <svg v-else class="x-mark" viewBox="0 0 28 28" width="28" height="28" role="img" :aria-label="l.label"><rect width="28" height="28" rx="7" fill="#242938" /><path transform="translate(7 7) scale(.5833)" fill="#fff" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
              </a>
            </li>
          </ul>
        </section>

        <nav class="tree" aria-label="Files">
          <p class="tree-head">Explorer</p>
          <ul>
            <li>
              <span class="folder open">{{ ROOT }}</span>
              <ul>
                <li v-for="path in Object.keys(staticFiles)" :key="path">
                  <a :href="`#${path}`" class="item" :class="{ current: current === path }" :aria-current="current === path ? 'page' : null" @click="drawerOpen = false">
                    <span class="badge" :class="`b-${ext(path)}`" aria-hidden="true">{{ ext(path) }}</span>{{ path }}
                  </a>
                </li>
                <li>
                  <button class="folder" :class="{ open: projectsOpen }" :aria-expanded="projectsOpen" @click="projectsOpen = !projectsOpen">{{ PROJECTS_DIR }}</button>
                  <ul v-if="projectsOpen">
                    <li v-if="!projects.length" class="tree-note">Nothing here yet</li>
                    <li v-for="p in projects" :key="p.slug">
                      <a :href="`#${projectPath(p)}`" class="item" :class="{ current: current === projectPath(p) }" :aria-current="current === projectPath(p) ? 'page' : null" @click="drawerOpen = false">
                        <span class="badge b-md" aria-hidden="true">md</span>{{ p.slug }}.md
                      </a>
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
          </ul>
        </nav>
      </aside>

      <button v-if="drawerOpen" class="scrim" aria-label="Close files" @click="drawerOpen = false" />

      <main class="editor">
        <div class="tabs" role="tablist" aria-label="Open files">
          <div v-for="path in tabs" :key="path" class="tab" :class="{ current: current === path }">
            <a :href="`#${path}`" role="tab" :aria-selected="current === path">
              <span class="badge" :class="`b-${ext(path)}`" aria-hidden="true">{{ ext(path) }}</span>{{ base(path) }}
            </a>
            <button class="close" :aria-label="`Close ${base(path)}`" @click="closeTab">×</button>
          </div>
        </div>

        <template v-if="file">
          <div class="pathbar">
            <p class="crumbs" aria-label="Path">
              <template v-for="(c, i) in crumbs" :key="i"><span v-if="i" class="sep" aria-hidden="true">›</span>{{ c }}</template>
            </p>
            <div v-if="file.lang === 'md'" class="view-switch" role="group" aria-label="Show as">
              <button :aria-pressed="mdView === 'preview'" @click="setMdView('preview')">Preview</button>
              <button :aria-pressed="mdView === 'source'" @click="setMdView('source')">Markdown</button>
            </div>
          </div>
          <div class="scroller" tabindex="0" :aria-label="base(current)">
            <MarkdownView v-if="previewing" :text="file.text" />
            <CodeView
              v-else
              :text="file.text"
              :lang="file.lang"
              :icons="file.icons"
              :active-line="activeLine"
              @select-line="activeLine = $event"
            />
          </div>
        </template>


        <div v-else class="empty">
          <p v-if="current">{{ base(current) }} doesn’t exist.</p>
          <p v-else>No file open.</p>
          <p>Open one of these:</p>
          <ul>
            <li v-for="path in Object.keys(staticFiles)" :key="path"><a :href="`#${path}`">{{ path }}</a></li>
          </ul>
        </div>
      </main>
    </div>

    <footer class="statusbar">
      <span class="sb-item">
        <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><circle cx="4.5" cy="3.5" r="1.6" fill="none" stroke="currentColor" stroke-width="1.3" /><circle cx="4.5" cy="12.5" r="1.6" fill="none" stroke="currentColor" stroke-width="1.3" /><circle cx="11.5" cy="5.5" r="1.6" fill="none" stroke="currentColor" stroke-width="1.3" /><path d="M4.5 5.1v5.8M11.5 7.1c0 2.4-3 2.2-6.4 3.8" fill="none" stroke="currentColor" stroke-width="1.3" /></svg>
        master
      </span>
      <span class="sb-item sb-wide">{{ profile.location }}</span>
      <span class="sb-spacer" />
      <span v-if="file?.live" class="sb-item sb-wide">Live from GitHub</span>
      <span v-if="file && previewing" class="sb-item">Preview</span>
      <span v-else-if="file" class="sb-item">{{ activeLine ? `Ln ${activeLine}` : `${lineCount} lines` }}</span>
      <span v-if="file" class="sb-item">{{ LANG_NAME[file.lang] }}</span>
      <span class="sb-item sb-wide">UTF-8</span>
    </footer>
  </div>
</template>

<style scoped>
.window {
  display: grid;
  grid-template-rows: auto 1fr auto;
  width: min(100% - 3rem, 84rem);
  height: calc(100dvh - 3rem);
  margin: 1.5rem auto;
  background: var(--editor);
  border: 1px solid var(--border);
  border-radius: 12px;
  box-shadow: var(--shadow);
  overflow: hidden;
}

/* title bar */
.titlebar {
  display: flex;
  align-items: center;
  gap: 1rem;
  height: 2.6rem;
  padding: 0 0.75rem 0 1rem;
  background: var(--chrome);
  border-bottom: 1px solid var(--border);
}
.title { flex: 1; color: var(--muted); font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.title-file { color: var(--text); }
.theme-btn, .files-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.3rem 0.65rem;
  background: none;
  border: 1px solid var(--border);
  border-radius: 6px;
  cursor: pointer;
  color: var(--muted);
}
.theme-btn:hover, .files-btn:hover { color: var(--text); background: var(--hover); }
.files-btn { display: none; }
.scrim { display: none; }

/* layout */
.body {
  display: grid;
  grid-template-columns: 17.5rem 1fr;
  min-height: 0;
}

/* explorer */
.explorer {
  background: var(--chrome);
  border-right: 1px solid var(--border);
  overflow-y: auto;
  min-height: 0;
}
.profile {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.25rem 0.9rem;
  align-items: center;
  padding: 1.25rem 1rem 1rem;
  border-bottom: 1px solid var(--border);
}
.avatar { border-radius: 50%; border: 2px solid var(--border); }
.profile h1 { margin: 0; font-size: 1rem; font-weight: 600; line-height: 1.3; }
.profile p { margin: 0; color: var(--muted); font-size: 0.82rem; line-height: 1.4; }
.profile .loc { color: var(--gutter); }
.socials {
  grid-column: 1 / -1;
  display: flex;
  gap: 0.5rem;
  margin: 0.85rem 0 0;
  padding: 0;
  list-style: none;
}
.socials a { display: block; border-radius: 7px; }
.socials img, .socials svg { display: block; border-radius: 7px; transition: transform 0.12s; }
.socials a:hover :is(img, svg) { transform: translateY(-1px); }

.tree { padding: 0.75rem 0 1.5rem; }
.tree-head { margin: 0 0 0.4rem; padding: 0 1rem; font-size: 0.78rem; font-weight: 600; color: var(--muted); }
.tree ul { list-style: none; margin: 0; padding: 0; }
.tree ul ul { padding-left: 0.85rem; }
.folder {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  width: 100%;
  padding: 0.2rem 1rem;
  background: none;
  border: 0;
  text-align: left;
  font-weight: 500;
  cursor: default;
}
button.folder { cursor: pointer; }
button.folder:hover { background: var(--hover); }
.folder::before {
  content: '';
  width: 0; height: 0;
  border-left: 4px solid currentColor;
  border-top: 4px solid transparent;
  border-bottom: 4px solid transparent;
  opacity: 0.7;
  transition: transform 0.12s;
}
.folder.open::before { transform: rotate(90deg); }
.item {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.22rem 1rem 0.22rem 1.6rem;
  text-decoration: none;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.item:hover { background: var(--hover); }
.item.current { background: var(--selected); }
.tree-note { padding: 0.25rem 1rem 0.25rem 1.6rem; color: var(--muted); font-size: 0.82rem; }

.badge {
  flex: none;
  display: inline-grid;
  place-items: center;
  min-width: 1.75rem;
  height: 1.05rem;
  padding: 0 0.2rem;
  border-radius: 3px;
  font: 600 0.62rem/1 var(--mono);
  color: #fff;
}
.b-php { background: #6e72b8; }
.b-md { background: #3f7fb8; }
.b-yml { background: #b0473f; }

/* editor */
.editor {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: auto auto 1fr;
  min-width: 0;
  min-height: 0;
}
.tabs {
  display: flex;
  overflow-x: auto;
  background: var(--chrome);
  border-bottom: 1px solid var(--border);
  scrollbar-width: thin;
}
.tab {
  display: flex;
  align-items: center;
  flex: none;
  border-right: 1px solid var(--border);
  color: var(--muted);
  position: relative;
}
.tab a {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.55rem 0.4rem 0.55rem 0.9rem;
  text-decoration: none;
}
.tab.current {
  background: var(--editor);
  color: var(--text);
  margin-bottom: -1px;
  border-bottom: 1px solid var(--editor);
}
.tab.current::before {
  content: '';
  position: absolute;
  inset: 0 0 auto;
  height: 2px;
  background: var(--accent);
}
.tab:not(.current):hover { background: var(--hover); }
.close {
  width: 1.4rem;
  height: 1.4rem;
  margin-right: 0.45rem;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 4px;
  background: none;
  color: var(--muted);
  font-size: 1rem;
  line-height: 1;
  cursor: pointer;
}
.close:hover { background: var(--hover); color: var(--text); }

.pathbar {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0 0.75rem 0 1.25rem;
  min-height: 2.25rem;
}
.crumbs {
  flex: 1;
  min-width: 0;
  margin: 0;
  padding: 0.4rem 0;
  color: var(--muted);
  font-size: 0.8rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sep { margin: 0 0.4rem; color: var(--gutter); }
.view-switch {
  display: flex;
  flex: none;
  padding: 2px;
  border: 1px solid var(--border);
  border-radius: 7px;
  background: var(--chrome);
}
.view-switch button {
  padding: 0.18rem 0.7rem;
  border: 0;
  border-radius: 5px;
  background: none;
  color: var(--muted);
  font-size: 0.78rem;
  cursor: pointer;
}
.view-switch button:hover { color: var(--text); }
.view-switch button[aria-pressed='true'] {
  background: var(--editor);
  color: var(--text);
  box-shadow: 0 0 0 1px var(--border);
}
.scroller { overflow: auto; min-height: 0; }

.empty {
  grid-row: 2 / -1;
  padding: 3rem 2rem;
  color: var(--muted);
}
.empty p { margin: 0 0 0.5rem; }
.empty ul { margin: 0.5rem 0 0; padding-left: 1.25rem; font-family: var(--mono); }
.empty a { color: var(--accent); }

/* status bar */
.statusbar {
  display: flex;
  align-items: center;
  gap: 1.1rem;
  height: 1.7rem;
  padding: 0 1rem;
  background: var(--chrome);
  border-top: 1px solid var(--border);
  color: var(--muted);
  font-size: 0.76rem;
  white-space: nowrap;
}
.sb-item { display: inline-flex; align-items: center; gap: 0.35rem; }
.sb-spacer { flex: 1; }

/* phones and small tablets: full-bleed window, explorer as a drawer */
@media (max-width: 52rem) {
  .window {
    width: 100%;
    height: 100dvh;
    margin: 0;
    border: 0;
    border-radius: 0;
  }
  .files-btn { display: inline-flex; }
  .body { grid-template-columns: 1fr; position: relative; }
  .explorer {
    position: absolute;
    inset: 0 auto 0 0;
    width: min(20rem, 88vw);
    z-index: 5;
    transform: translateX(-100%);
    visibility: hidden;
    transition: transform 0.2s, visibility 0.2s;
    box-shadow: var(--shadow);
  }
  .explorer.open { transform: none; visibility: visible; }
  .scrim {
    display: block;
    position: absolute;
    inset: 0;
    z-index: 4;
    border: 0;
    background: rgb(0 0 0 / 0.35);
  }
  .pathbar { padding: 0 0.5rem 0 1rem; }
  .sb-wide { display: none; }
  .title-file { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .explorer, .socials img, .socials svg, .folder::before { transition: none; }
}
</style>
