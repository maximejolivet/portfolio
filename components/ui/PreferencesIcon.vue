<script setup lang="ts">
withDefaults(
  defineProps<{
    size?: number
  }>(),
  { size: 20 },
)
</script>

<template>
  <!-- "Aa" over a slider: text size and display settings. Stroke in currentColor, so it follows the text colour. -->
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.75"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    class="shrink-0"
  >
    <path d="M2.5 12.5 5.5 4.5l3 8" />
    <path d="M3.4 9.6h4.2" />
    <circle cx="13.6" cy="11.2" r="2.2" />
    <path d="M15.8 8.4v5" />
    <path d="M3 19.5h18" stroke-width="1.25" />
    <circle cx="14" cy="19.5" r="2.1" fill="currentColor" />
  </svg>
</template>
