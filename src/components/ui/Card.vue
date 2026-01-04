<template>
  <div :class="`bg-white border rounded p-4 shadow-sm ${className || ''}`">
    <slot />
  </div>
</template>

<script setup lang="ts">
interface Props {
  className?: string
}

defineProps<Props>()
</script>