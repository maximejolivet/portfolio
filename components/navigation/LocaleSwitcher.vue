<script setup lang="ts">
const { locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const localePath = useLocalePath()

// Each language is shown with its country flag; the country name is kept for screen readers only.
// English is en-US (see CLAUDE.md), so it gets the US flag.
const LOCALES = [
  { code: 'fr', flag: '/flag-fr.svg', country: 'localeSwitcher.france' },
  { code: 'en', flag: '/flag-us.svg', country: 'localeSwitcher.unitedStates' },
] as const
</script>

<template>
  <div class="flex h-9 items-stretch overflow-hidden rounded-full border border-border">
    <NuxtLink
      v-for="item in LOCALES"
      :key="item.code"
      :to="switchLocalePath(item.code) || localePath('/', item.code)"
      :hreflang="item.code"
      :aria-current="item.code === locale ? 'true' : undefined"
      class="relative flex min-w-11 items-center justify-center px-3 transition-opacity not-first:shadow-[inset_1px_0_0_var(--line)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
      :class="item.code === locale ? 'bg-foreground' : 'opacity-60 hover:opacity-100'"
    >
      <img :src="item.flag" alt="" width="24" height="16" class="h-4 w-6 object-cover" aria-hidden="true">
      <span class="sr-only">{{ $t(item.country) }}</span>
    </NuxtLink>
  </div>
</template>
