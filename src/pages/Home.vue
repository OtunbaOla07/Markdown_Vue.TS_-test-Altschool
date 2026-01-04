<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100 p-6">
    <div class="max-w-2xl w-full">
      <h1 class="text-3xl font-semibold mb-4">Markdown Editor</h1>
      <p class="mb-6 text-gray-700">Create and preview Markdown with an accessible editor and live preview.</p>
      <router-link to="/editor">
        <Button>Open Editor</Button>
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import Button from '../components/ui/Button.vue'
</script>