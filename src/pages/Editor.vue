<template>
  <div class="min-h-screen p-6 bg-gray-100">
    <div class="max-w-6xl mx-auto">
      <header class="flex items-center justify-between mb-4">
        <h2 class="text-xl font-semibold">Editor</h2>
        <div class="space-x-2">
          <Button @click="copyMarkdown">Copy Markdown</Button>
          <Button @click="copyHtml">Copy HTML</Button>
        </div>
      </header>

      <main class="grid md:grid-cols-2 gap-4">
        <Card class="editor-pane">
          <label for="md-editor" class="sr-only">Markdown editor</label>
          <Textarea
            id="md-editor"
            v-model="value"
            @keydown="handleKeyDown"
            aria-label="Markdown editor"
          />
          <div class="mt-2 text-sm text-gray-600">Tip: Press Ctrl/Cmd+B to insert bold markup.</div>
          <div class="mt-2 flex items-center justify-between text-sm text-gray-700" aria-live="polite">
            <div>Words: <strong>{{ wordCount }}</strong></div>
            <div>Characters: <strong>{{ charCount }}</strong></div>
          </div>
          <!-- Accessible status for screen readers -->
          <div class="sr-only" aria-live="polite">{{ wordCount }} words, {{ charCount }} characters</div>
        </Card>

        <Card class="preview-pane" aria-live="polite">
          <div v-html="html" />
        </Card>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick } from 'vue'
import { marked } from 'marked'
import DOMPurify from 'dompurify'
import Textarea from '../components/ui/Textarea.vue'
import Card from '../components/ui/Card.vue'
import Button from '../components/ui/Button.vue'

const initial = `# Welcome\n\nThis is a simple markdown editor.\n\n- Use **bold**\n- Use *italic*\n\n[Link](https://example.com)`

const value = ref(initial)

const charCount = computed(() => value.value.length)
const wordCount = computed(() => {
  const matches = value.value.trim().match(/\S+/g)
  return matches ? matches.length : 0
})

const html = computed(() => {
  const raw = marked.parse(value.value)
  return DOMPurify.sanitize(raw)
})

const handleKeyDown = (e: KeyboardEvent) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
    e.preventDefault()
    const el = e.target as HTMLTextAreaElement
    const start = el.selectionStart
    const end = el.selectionEnd
    const selected = value.value.slice(start, end)
    const wrapped = `**${selected || 'bold text'}**`
    const newVal = value.value.slice(0, start) + wrapped + value.value.slice(end)
    value.value = newVal
    nextTick(() => {
      el.selectionStart = el.selectionEnd = start + wrapped.length
    })
  }
}

const copyMarkdown = () => {
  navigator.clipboard?.writeText(value.value)
}

const copyHtml = () => {
  navigator.clipboard?.writeText(html.value)
}
</script>