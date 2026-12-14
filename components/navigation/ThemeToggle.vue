<script setup lang="ts">
const { theme } = useThemeMode()

// Sun and moon are the two modes; the active one is filled with the ink colour, like the language switcher.
const OPTIONS = [
  { value: 'day', icon: 'lucide:sun', labelKey: 'theme.day' },
  { value: 'night', icon: 'lucide:moon', labelKey: 'theme.night' },
] as const
</script>

<template>
  <div class="flex h-11 items-stretch overflow-hidden rounded-full border border-border">
    <button
      v-for="option in OPTIONS"
      :key="option.value"
      type="button"
      class="lowercase rounded-full relative flex w-11 items-center justify-center transition-colors not-first:shadow-[inset_1px_0_0_var(--line)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
      :class="theme === option.value ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground'"
      :aria-label="$t(option.labelKey)"
      :aria-pressed="theme === option.value"
      @click="theme = option.value"
    >
      <UiAppIcon :icon="option.icon" class="size-4" />
    </button>
  </div>
</template>
