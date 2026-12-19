<script setup lang="ts">
const i18nHead = useLocaleHead()
const { preferencesOpen } = usePreferences()

useHead({
  htmlAttrs: computed(() => i18nHead.value.htmlAttrs),
  link: computed(() => i18nHead.value.link),
  meta: computed(() => i18nHead.value.meta),
  script: [
    {
      // Chromium only: prerenders case studies on hover (see shared/utils/speculationRules.ts).
      key: 'speculation-rules',
      type: 'speculationrules',
      innerHTML: JSON.stringify(buildSpeculationRules()),
    },
    {
      'key': 'ia-widget',
      'src': 'https://ia.maxime.bzh/widget.js',
      'data-trigger': '#ia-chat-trigger',
      'async': true,
    },
  ],
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <LayoutCustomCursor v-if="!preferencesOpen" />
  <LayoutPreferencesPanel v-if="preferencesOpen" />
  <LayoutKonamiEasterEgg />
  <LayoutFloatingActions />
</template>
