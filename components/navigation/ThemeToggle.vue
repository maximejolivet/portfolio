<script setup lang="ts">
const { theme } = useThemeMode()

// Sun and moon are the two modes; the active one gets the same ink rule as the language switcher.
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
      class="lowercase rounded-full relative flex w-11 items-center justify-center transition-colors not-first:border-l not-first:border-border focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
      :class="theme === option.value ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'"
      :aria-label="$t(option.labelKey)"
      :aria-pressed="theme === option.value"
      @click="theme = option.value"
    >
      <UiAppIcon :icon="option.icon" class="size-4" />
      <span
        aria-hidden="true"
        class="absolute inset-x-0 top-0 h-[3px] origin-left bg-foreground transition-transform duration-300 ease-out"
        :class="theme === option.value ? 'scale-x-100' : 'scale-x-0'"
      />
    </button>
  </div>
</template>
