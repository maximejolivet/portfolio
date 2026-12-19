<script setup lang="ts">
const { locale } = useI18n()
const localePath = useLocalePath()
const { data: projects } = await useProjects()

const previewCaseStudies = computed(() =>
  projects.value
    .filter((p) => p.category === 'pro')
    .sort((a, b) => b.year.localeCompare(a.year))
    .slice(0, 3)
    .map((p) => localizeProject(p, locale.value)),
)

// Phone: the three projects become a swipeable row (1.5 slides visible, so the next
// card peeks in). Wider screens keep the grid. Decided on the client, so the server
// renders the grid and the phone switches after mount.
const isMobile = ref(false)
const swiperAttrs = { 'slides-per-view': '1.5', 'space-between': '0' }

onMounted(() => {
  const query = window.matchMedia('(max-width: 639px)')
  isMobile.value = query.matches
  query.addEventListener('change', (e) => {
    isMobile.value = e.matches
  })
})

const dotClass = (dot: 'mint' | 'gold') => (dot === 'mint' ? 'bg-mint' : 'bg-primary')

// Rendered as pixels (server/api/project-title.svg.get.ts) rather than DOM
// text, so the client name is readable but not crawlable from this indexed
// page - see the noindex'd /projects/[slug] for the real accessible name.
// Looked up server-side by the project's opaque id, never passed as text,
// so the name doesn't leak into the page source via the <img src> either.
function titleImageSrc(id: string) {
  return `/api/project-title.svg?id=${id}&lang=${locale.value === 'en' ? 'en' : 'fr'}`
}
</script>

<template>
  <LayoutPageSection id="projects-list" bare class="overflow-hidden pt-24">
    <UiContainer>
      <UiSectionHeading
        :title="$t('home.projects.sectionTitle')"
        icon="lucide:folder-open"
        diamond="gold"
      >
        <template #caption>
          <NuxtLink
            :to="localePath('projects')"
            rel="nofollow"
            class="-my-3 inline-flex min-h-11 items-center gap-1 hover:text-accent-text"
          >
            {{ $t('home.projects.viewAll') }}<UiAppIcon icon="lucide:arrow-right" class="size-3" />
          </NuxtLink>
        </template>
      </UiSectionHeading>
    </UiContainer>

    <UiContainer>
      <component
        :is="isMobile ? 'swiper-container' : 'div'"
        v-bind="isMobile ? swiperAttrs : {}"
        :class="isMobile ? 'block -mr-4' : 'grid gap-7 sm:grid-cols-2 lg:grid-cols-3'"
      >
        <component
          :is="isMobile ? 'swiper-slide' : 'div'"
          v-for="project in previewCaseStudies"
          :key="project.id"
          :class="isMobile ? 'pr-4' : 'contents'"
        >
          <NuxtLink
            :to="localePath({ name: 'projects-slug', params: { slug: project.slug } })"
          :rel="project.category === 'pro' ? 'nofollow' : undefined"
          :style="{ viewTransitionName: `project-${project.id}` }"
          :aria-label="project.category === 'personal' ? `${project.title} (${project.year}) - ${$t('projectsPage.viewProject')}` : undefined"
          class="group flex flex-col gap-3.5"
        >
          <div class="relative aspect-[4/3] overflow-hidden rounded-none border border-border bg-card">
            <NuxtImg
              v-if="project.image"
              :src="project.image"
              :alt="project.type"
              loading="lazy"
              class="size-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <CardsProjectLogoPlate
              v-else-if="project.logo"
              :logo="project.logo"
              :logo-color="project.logoColor ?? '#1d3540'"
              :alt="project.type"
              class="size-full rounded-none border-0"
            />
            <UiImagePlaceholder
              v-else
              :label="$t('projectsPage.capturesPending')"
              :dot-class="dotClass(project.dot)"
              class="size-full rounded-none border-0"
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
          <div class="flex flex-col gap-1.5">
            <div class="flex items-baseline justify-between gap-2">
              <img
                :src="titleImageSrc(project.id)"
                :alt="project.category === 'personal' ? project.title : ''"
                :aria-hidden="project.category === 'personal' ? undefined : 'true'"
                height="28"
                class="project-title-img h-7 min-w-0 max-w-full"
              >
              <span class="shrink-0 font-mono text-[0.8125rem] text-subtle">{{ project.year }}</span>
            </div>
            <div v-if="project.tags.length" class="font-mono text-xs text-muted-foreground">
              {{ project.tags.slice(0, 2).join(' · ') }}
            </div>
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
        </component>
      </component>
    </UiContainer>
  </LayoutPageSection>
</template>
