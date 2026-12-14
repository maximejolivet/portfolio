<script setup lang="ts">
import { NuxtLink } from '#components'
import { TECH_CATEGORIES } from '~/constants/techstack'

const { t } = useI18n()
const localePath = useLocalePath()
const { data: projects } = await useProjects()

const matchCounts = computed(() => {
  const counts: Record<string, number> = {}
  for (const category of TECH_CATEGORIES) {
    for (const item of category.items) {
      counts[item.id] = projectsForTech(item.id, projects.value).length
    }
  }
  return counts
})

// Theme tokens (assets/css/main.css), each one checked against the light and night surfaces.
const LABEL_COLORS = ['text-label-1', 'text-label-2', 'text-label-3']
const LABEL_COLOR_HEX = ['var(--label-1)', 'var(--label-2)', 'var(--label-3)']

function labelColor(index: number) {
  return LABEL_COLORS[index % LABEL_COLORS.length]
}

const CATEGORY_ICONS: Record<string, string> = {
  languages: 'lucide:braces',
  frontend: 'lucide:layout-panel-top',
  backend: 'lucide:server',
  cms: 'lucide:layout-template',
  database: 'lucide:database',
  ai: 'lucide:brain-circuit',
  aiTools: 'lucide:bot',
  devops: 'lucide:cloud',
  security: 'lucide:shield',
  testing: 'lucide:flask-conical',
  tools: 'lucide:wrench',
  watch: 'lucide:telescope',
}

// These logos ship with no brand color baked in (they rely on currentColor),
// which renders them plain white/ink instead of a distinct color like their neighbors.
const ICON_COLOR_OVERRIDES: Record<string, string> = {
  'github-copilot': '#8957e5',
  'openai-codex': '#10a37f',
  'chatgpt': '#ef767a',
  'vercel': '#e759b6',
}

// The chip text always uses the category label colour, so it stays readable on the page.
function tagStyle(categoryIndex: number) {
  const color = LABEL_COLOR_HEX[categoryIndex % LABEL_COLOR_HEX.length]

  return {
    color,
    borderColor: `color-mix(in srgb, ${color} 35%, transparent)`,
    backgroundColor: `color-mix(in srgb, ${color} 6%, transparent)`,
  }
}

// Brand colours only tint the icon (decorative), never the text.
function iconStyle(itemId: string) {
  const color = ICON_COLOR_OVERRIDES[itemId]
  return color ? { color } : undefined
}

// Icons are referenced from public/tech-sprite.svg (scripts/generate-tech-sprite.mjs) instead of
// inlined, so the home DOM keeps one <svg> per icon and no path data. Keep the id format in sync.
function spriteHref(ref: string) {
  return `/tech-sprite.svg#tech-${ref.replace(':', '-')}`
}

const caption = computed(() =>
  [t('techSection.titleStart'), t('techSection.titleHighlight'), t('techSection.titleEnd')]
    .join(' ')
    .toLowerCase(),
)
</script>

<template>
  <LayoutPageSection id="tech" class="pt-24">
    <UiSectionHeading
      :title="$t('techSection.eyebrow')"
      icon="lucide:code"
      diamond="mint"
      :caption="caption"
    />

    <p class="-mt-4 mb-2 font-mono text-xs text-subtle">
      {{ t('techSection.filterHint') }}
    </p>

    <div class="flex flex-col">
      <div
        v-for="(category, index) in TECH_CATEGORIES"
        :key="category.id"
        class="group grid gap-x-5 gap-y-2 border-b border-border px-3 py-6 transition-colors hover:bg-stripe/50 sm:grid-cols-[2.5rem_190px_1fr] sm:items-start"
      >
        <svg
          class="size-5 sm:pt-0.5"
          :class="labelColor(index)"
          fill="currentColor"
          aria-hidden="true"
          focusable="false"
        >
          <use :href="spriteHref(CATEGORY_ICONS[category.id])" />
        </svg>

        <div class="flex flex-col gap-1">
          <div class="font-mono text-sm font-bold tracking-[1.5px]" :class="labelColor(index)">
            {{ t(category.labelKey).toUpperCase() }}
          </div>
          <p class="max-w-xs text-xs leading-snug text-subtle">
            {{ t(category.descriptionKey) }}
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-1.5">
          <component
            :is="matchCounts[item.id] ? NuxtLink : 'span'"
            v-for="item in category.items"
            :key="item.id"
            :to="
              matchCounts[item.id]
                ? { path: localePath('projects'), query: { tech: item.id } }
                : undefined
            "
            :rel="matchCounts[item.id] ? 'nofollow' : undefined"
            class="inline-flex min-h-11 items-center gap-1.5 rounded-none border tag-surface px-3 py-1.5 font-mono text-sm transition-transform"
            :class="matchCounts[item.id] && 'cursor-pointer hover:scale-105'"
            :style="tagStyle(index)"
            :title="
              matchCounts[item.id]
                ? t('techSection.viewProjects', { count: matchCounts[item.id] })
                : undefined
            "
          >
            <svg
              class="size-4 shrink-0"
              fill="currentColor"
              aria-hidden="true"
              focusable="false"
              :style="iconStyle(item.id)"
            >
              <use :href="spriteHref(item.icon)" />
            </svg>
            {{ item.name }}
            <span
              v-if="matchCounts[item.id]"
              class="flex size-4 shrink-0 items-center justify-center rounded-none bg-card text-foreground text-[0.6875rem] leading-none"
            >{{ matchCounts[item.id] }}</span>
          </component>
        </div>
      </div>
    </div>
  </LayoutPageSection>
</template>
