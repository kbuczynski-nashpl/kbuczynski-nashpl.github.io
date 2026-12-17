<script setup>
import { computed } from 'vue'
import { highlight } from '../highlight.js'

const props = defineProps({
  text: { type: String, required: true },
  lang: { type: String, required: true },
  icons: { type: Object, default: null }, // string value -> skillicons id
  activeLine: { type: Number, default: 0 },
})
defineEmits(['select-line'])

const lines = computed(() => {
  const out = highlight(props.text, props.lang)
  if (out.length > 1 && out[out.length - 1].length === 0) out.pop()
  return out
})

// Markdown image links also show the picture under the line.
const images = (line) =>
  line.filter((t) => t.c === 'link' && t.href && t.v.startsWith('!')).map((t) => t.href)

const iconFor = (t) => {
  if (!props.icons || t.c !== 'str') return null
  const id = props.icons[t.v.replace(/^["']|["']$/g, '')]
  return id ? `https://skillicons.dev/icons?i=${id}&theme=dark` : null
}
</script>

<template>
  <div class="code" :class="`lang-${lang}`">
    <div
      v-for="(line, n) in lines"
      :key="n"
      class="row"
      :class="{ active: activeLine === n + 1 }"
      @click="$emit('select-line', n + 1)"
    >
      <span class="ln" aria-hidden="true">{{ n + 1 }}</span>
      <span class="lc"><template v-for="(t, k) in line" :key="k"><img
            v-if="iconFor(t)"
            class="ic"
            :src="iconFor(t)"
            alt=""
            width="18"
            height="18"
            loading="lazy"
          /><a v-if="t.href" :href="t.href" :class="['t', t.c]">{{ t.v }}</a><span v-else-if="t.c" :class="['t', t.c]">{{ t.v }}</span><template v-else>{{ t.v }}</template></template>{{ line.length ? '' : '​' }}<span
          v-for="src in images(line)"
          :key="src"
          class="thumb"
        ><img :src="src" alt="" loading="lazy" /></span></span>
    </div>
  </div>
</template>

<style scoped>
.code {
  font: 400 0.95rem/1.7 var(--mono);
  padding: 0.75rem 0 4rem;
  color: var(--text);
}
.row {
  display: grid;
  grid-template-columns: 4.25rem 1fr;
  cursor: text;
}
.row.active { background: var(--line-hl); }
.row.active .ln { color: var(--text); }
.ln {
  text-align: right;
  padding-right: 1.5rem;
  color: var(--gutter);
  user-select: none;
  font-variant-numeric: tabular-nums;
}
.lc {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  padding-right: 1.5rem;
  min-width: 0;
}
.thumb { display: block; margin: 0.5rem 0 0.75rem; }
.thumb img {
  display: block;
  max-width: min(100%, 26rem);
  max-height: 16rem;
  border: 1px solid var(--border);
  border-radius: 6px;
}
.ic {
  display: inline-block;
  vertical-align: -0.22em;
  margin-right: 0.45em;
  border-radius: 4px;
}

.t.com { color: var(--t-com); font-style: italic; }
.t.tag, .t.kw { color: var(--t-kw); }
.t.str { color: var(--t-str); }
.t.num { color: var(--t-num); }
.t.type { color: var(--t-type); }
.t.fn { color: var(--t-fn); }
.t.var { color: var(--t-var); }
.t.op { color: var(--t-op); }
.t.key { color: var(--t-key); }
.t.head { color: var(--t-fn); font-weight: 600; }
.t.quote { color: var(--t-str); font-style: italic; }
.t.bullet { color: var(--t-num); }
.t.code { color: var(--t-type); }
.t.bold { color: var(--t-strong); font-weight: 600; }
.t.hr, .t.fence { color: var(--gutter); }
.t.link { color: var(--accent); }
a.t { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 0.2em; }
a.t:hover { text-decoration-thickness: 2px; }

@media (max-width: 52rem) {
  .code { font-size: 0.85rem; }
  .row { grid-template-columns: 2.75rem 1fr; }
  .ln { padding-right: 0.85rem; }
  .lc { padding-right: 1rem; }
}
</style>
