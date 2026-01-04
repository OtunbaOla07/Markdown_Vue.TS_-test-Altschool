<template>
  <textarea
    :class="`w-full min-h-[200px] resize-vertical px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-300 ${className || ''}`"
    v-bind="$attrs"
  />
</template>

<script setup lang="ts">
interface Props {
  className?: string
}

defineProps<Props>()
</script>