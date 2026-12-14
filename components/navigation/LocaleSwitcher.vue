<script setup lang="ts">
const { locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const localePath = useLocalePath()

// Each language is named in its own language (endonym), so the labels need no translation.
const LOCALES = [
  { code: 'fr', name: 'Français', label: 'fr' },
  { code: 'en', name: 'English', label: 'en' },
] as const
</script>

<template>
  <div class="flex h-9 items-stretch overflow-hidden rounded-full border border-border font-mono text-sm">
    <NuxtLink
      v-for="item in LOCALES"
      :key="item.code"
      :to="switchLocalePath(item.code) || localePath('/', item.code)"
      :hreflang="item.code"
      :aria-label="`${item.label} — ${item.name}`"
      :aria-current="item.code === locale ? 'true' : undefined"
      class="relative flex min-w-11 items-center justify-center px-3 transition-colors not-first:shadow-[inset_1px_0_0_var(--line)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
      :class="item.code === locale ? 'bg-foreground font-bold text-background' : 'text-muted-foreground hover:text-foreground'"
    >
      {{ item.label }}
    </NuxtLink>
  </div>
</template>
