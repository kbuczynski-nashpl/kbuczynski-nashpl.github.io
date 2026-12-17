<script setup>
import { computed } from 'vue'
import { marked } from 'marked'
import DOMPurify from 'dompurify'

const props = defineProps({ text: { type: String, required: true } })

// READMEs can come from GitHub, so the HTML is always sanitised.
const html = computed(() => DOMPurify.sanitize(marked.parse(props.text, { gfm: true })))
</script>

<template>
  <!-- eslint-disable-next-line vue/no-v-html -->
  <article class="md" v-html="html" />
</template>

<style scoped>
.md {
  max-width: 46rem;
  padding: 1.75rem 2.5rem 4rem;
  font: 400 1rem/1.7 var(--sans);
  color: var(--text);
}
.md :deep(> :first-child) { margin-top: 0; }

.md :deep(h1),
.md :deep(h2),
.md :deep(h3),
.md :deep(h4) {
  margin: 2rem 0 0.75rem;
  line-height: 1.25;
  font-weight: 600;
  color: var(--t-strong);
}
.md :deep(h1) { font-size: 1.85rem; margin-top: 0; }
.md :deep(h2) {
  font-size: 1.3rem;
  padding-bottom: 0.4rem;
  border-bottom: 1px solid var(--border);
}
.md :deep(h3) { font-size: 1.08rem; }

.md :deep(p),
.md :deep(ul),
.md :deep(ol),
.md :deep(blockquote),
.md :deep(pre),
.md :deep(table) { margin: 0 0 1rem; }

.md :deep(ul),
.md :deep(ol) { padding-left: 1.35rem; }
.md :deep(li) { margin: 0.3rem 0; }
.md :deep(li::marker) { color: var(--t-num); }
.md :deep(strong) { font-weight: 600; color: var(--t-strong); }

.md :deep(a) {
  color: var(--accent);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.2em;
}
.md :deep(a:hover) { text-decoration-thickness: 2px; }

/* The one-line summary at the top of each project. */
.md :deep(blockquote) {
  padding: 0.1rem 0 0.1rem 1rem;
  border-left: 3px solid var(--accent);
  color: var(--muted);
  font-size: 1.08rem;
}
.md :deep(blockquote p) { margin: 0; }

.md :deep(code) {
  padding: 0.1em 0.35em;
  border-radius: 4px;
  background: var(--hover);
  border: 1px solid var(--border);
  font: 0.88em var(--mono);
  color: var(--t-type);
}
.md :deep(pre) {
  padding: 0.9rem 1.1rem;
  overflow-x: auto;
  border-radius: 8px;
  background: var(--chrome);
  border: 1px solid var(--border);
}
.md :deep(pre code) {
  padding: 0;
  border: 0;
  background: none;
  color: var(--text);
  font-size: 0.86rem;
}

.md :deep(hr) {
  margin: 2rem 0;
  border: 0;
  border-top: 1px solid var(--border);
}
.md :deep(img) {
  max-width: 100%;
  border-radius: 6px;
}
.md :deep(table) { border-collapse: collapse; }
.md :deep(th),
.md :deep(td) {
  padding: 0.4rem 0.75rem;
  border: 1px solid var(--border);
  text-align: left;
}

@media (max-width: 52rem) {
  .md { padding: 1.25rem 1rem 3rem; font-size: 0.95rem; }
  .md :deep(h1) { font-size: 1.5rem; }
}
</style>
