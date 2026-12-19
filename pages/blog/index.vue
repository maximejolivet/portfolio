<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  title: () => `${t('blog.title')} - Maxime Jolivet`,
  ogTitle: () => `${t('blog.title')} - Maxime Jolivet`,
  description: () => t('blog.subtitle'),
})

// The whole blog section is kept out of search results (see the same
// meta on pages/blog/[slug].vue).
useHead({
  meta: [{ name: 'robots', content: 'noindex, nofollow' }],
  link: [
    {
      rel: 'alternate',
      type: 'application/rss+xml',
      title: 'Blog (RSS)',
      href: '/api/blog/rss.xml',
    },
  ],
})

const searchQuery = ref('')

const { data: articles, pending, error } = useArticles()

const title = (article: ArticleSummary) =>
  (locale.value === 'en' ? article.title_en : article.title_fr) || article.title_fr
const excerpt = (article: ArticleSummary) =>
  (locale.value === 'en' ? article.excerpt_en : article.excerpt_fr) || article.excerpt_fr
const slug = (article: ArticleSummary) =>
  locale.value === 'en' ? article.slug_en : article.slug_fr

const filteredArticles = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  if (!query) return articles.value
  return articles.value.filter((article) =>
    `${title(article)} ${excerpt(article)}`.toLowerCase().includes(query),
  )
})

const formattedDate = (value: string) =>
  new Date(value).toLocaleDateString(resolveDateLocale(locale.value), {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
</script>

<template>
  <div>
    <SectionsPageIntro
      :eyebrow="$t('blog.eyebrow')"
      :title="$t('blog.title')"
      :subtitle="$t('blog.subtitle')"
    />

    <LayoutPageSection bare>
      <UiContainer class="max-w-[880px]">
        <div v-if="pending" class="flex flex-col pb-20">
          <div v-for="i in 4" :key="i" class="flex flex-col gap-2.5 border-b border-border py-7">
            <UiSkeleton class="h-3 w-24" />
            <UiSkeleton class="h-6 w-3/4" />
            <UiSkeleton class="h-4 w-full" />
            <UiSkeleton class="h-4 w-2/3" />
          </div>
        </div>
        <UiEmptyState
          v-else-if="error"
          icon="lucide:wifi-off"
          :message="$t('blog.error')"
        />
        <UiEmptyState
          v-else-if="!articles.length"
          icon="lucide:inbox"
          :message="$t('blog.empty')"
        />

        <template v-else>
          <div class="pb-6">
            <div class="relative">
              <UiAppIcon
                icon="lucide:search"
                class="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <input
                v-model="searchQuery"
                type="text"
                autocomplete="off"
                :placeholder="$t('blog.searchPlaceholder')"
                :aria-label="$t('blog.searchPlaceholder')"
                class="w-full rounded-none border border-border bg-background py-2.5 pl-10 pr-4 font-sans text-sm text-foreground placeholder:text-muted-foreground focus:border-accent"
              >
            </div>
          </div>

          <UiEmptyState
            v-if="!filteredArticles.length"
            icon="lucide:search-x"
            :message="$t('blog.noResults')"
          />

          <div v-else class="flex flex-col pb-20">
            <NuxtLink
              v-for="article in filteredArticles"
              :key="article.id"
              :to="localePath(`/blog/${slug(article)}`)"
              class="flex flex-col gap-2.5 border-b border-border py-7"
            >
              <div class="font-mono text-[0.8125rem] text-subtle">
                {{ formattedDate(article.published_at) }}
              </div>
              <h2
                class="text-balance font-display text-[1.5625rem] font-bold leading-[1.25] tracking-[-0.5px] text-foreground hover:text-accent-text"
              >
                {{ title(article) }}
              </h2>
              <p class="text-pretty font-sans text-sm leading-[1.65] text-muted-foreground">
                {{ excerpt(article) }}
              </p>
              <span
                class="mt-0.5 inline-flex items-center gap-1 rounded-full border border-accent-text px-3 py-1.5 font-mono text-[0.8438rem] font-semibold text-accent-text"
              >
                {{ $t('blog.read_more') }}<UiAppIcon icon="lucide:arrow-right" class="size-3" />
              </span>
            </NuxtLink>
          </div>
        </template>
      </UiContainer>
    </LayoutPageSection>
  </div>
</template>
