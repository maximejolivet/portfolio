<script setup lang="ts">
import type { LocalizedProject } from '~/composables/useProjects'
import { iconStyle, spriteHref } from '~/utils/techIcon'
import { techForTag } from '~/utils/techProjectMatch'

const props = defineProps<{
  project: LocalizedProject
}>()

const localePath = useLocalePath()

const dotClass = computed(() => (props.project.dot === 'mint' ? 'bg-mint' : 'bg-primary'))

// Only the skill themes below are shown, as logos; the tag text stays for screen readers only.
const SHOWN_CATEGORIES = ['languages', 'watch', 'frontend', 'backend', 'cms', 'database', 'ai']

const tagChips = computed(() =>
  props.project.tags.flatMap((tag) => {
    const tech = techForTag(tag)
    if (!tech || !SHOWN_CATEGORIES.includes(tech.categoryId)) return []
    return [{ tag, label: tag.charAt(0).toUpperCase() + tag.slice(1), tech }]
  }),
)
</script>

<template>
  <NuxtLink
    :to="localePath({ name: 'projects-slug', params: { slug: project.slug } })"
    :rel="project.category === 'pro' ? 'nofollow' : undefined"
    :style="{ viewTransitionName: `project-${project.id}` }"
    class="card-hover-gradient group flex flex-col overflow-hidden rounded-none border border-border bg-card sm:flex-row"
  >
    <div class="relative w-full shrink-0 overflow-hidden sm:w-64 md:w-80">
      <NuxtImg
        v-if="project.image"
        :src="project.image"
        :alt="project.category === 'personal' ? project.title : ''"
        loading="lazy"
        class="aspect-video size-full object-cover transition-transform duration-500 group-hover:scale-105 sm:aspect-auto sm:h-full"
      />
      <CardsProjectLogoPlate
        v-else-if="project.logo"
        :logo="project.logo"
        :logo-color="project.logoColor ?? '#1d3540'"
        :alt="project.category === 'personal' ? project.title : ''"
        class="aspect-video size-full rounded-none border-0 sm:aspect-auto sm:h-full"
      />
      <UiImagePlaceholder
        v-else
        :dot-class="dotClass"
        :label="$t('projectsPage.capturesPending')"
        class="aspect-video size-full rounded-none border-0 sm:aspect-auto sm:h-full"
      />
      <div
        class="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/35"
      >
        <span
          class="flex size-12 scale-75 items-center justify-center rounded-full bg-background/90 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
        >
          <UiAppIcon icon="lucide:eye" class="size-5 text-foreground" />
        </span>
      </div>
    </div>

    <div class="flex min-w-0 flex-1 flex-col gap-2.5 p-5">
      <div class="flex flex-wrap items-start justify-between gap-2">
        <span class="flex flex-wrap items-center gap-2.5 font-mono text-[0.8125rem] text-subtle">
          {{ project.year }} · {{ project.type
          }}<template v-if="project.company"> · {{ project.company }} </template>
        </span>
        <UiBadge
          :class="
            project.category === 'pro' ? 'tag-surface text-primary-text' : 'tag-surface text-accent-text'
          "
        >
          {{
            project.category === 'pro'
              ? $t('projectsPage.categoryPro')
              : $t('projectsPage.categoryPersonal')
          }}
        </UiBadge>
      </div>

      <h2
        class="text-balance font-display text-xl font-bold leading-[1.25] tracking-[-0.4px] text-foreground"
      >
        {{ project.title }}
      </h2>

      <p v-if="project.tagline" class="text-pretty font-sans text-sm leading-[1.6] text-muted-foreground">
        {{ project.tagline }}
      </p>
      <ul v-if="tagChips.length" class="flex max-w-full gap-1.5 overflow-x-auto">
        <li v-for="chip in tagChips" :key="chip.tag" class="shrink-0">
          <span class="tag-surface flex size-9 items-center justify-center border border-border text-foreground">
            <svg
              class="size-5 shrink-0"
              fill="currentColor"
              aria-hidden="true"
              focusable="false"
              :style="iconStyle(chip.tech.id)"
            >
              <use :href="spriteHref(chip.tech.icon)" />
            </svg>
            <span class="sr-only">{{ chip.label }}</span>
          </span>
        </li>
      </ul>
      <span
        class="mt-1 flex w-fit items-center gap-1.5 rounded-full border border-accent-text px-3 py-1.5 font-mono text-xs font-semibold text-accent-text transition-colors group-hover:text-primary-text"
      >
        {{ $t('projectsPage.viewProject') }}
        <UiAppIcon
          icon="lucide:arrow-right"
          class="size-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
        />
      </span>
    </div>
  </NuxtLink>
</template>
