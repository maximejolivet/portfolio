<script setup lang="ts">
import { NAV_ITEMS } from '~/constants/nav'
import { AVAILABILITY_STATUS } from '~/constants/contact'

// The header shows the main text links only. The logo already leads home, so the home icon and
// the recommendations link (mobile menu only) are left out.
const HEADER_ITEMS = NAV_ITEMS.filter((item) => item.id !== 'recommendations' && !item.iconOnly)

const localePath = useLocalePath()

const isAvailable = AVAILABILITY_STATUS === 'open_to_work'

const hidden = ref(false)
let lastScrollY = 0

function onScroll() {
  const currentY = window.scrollY
  const scrollingDown = currentY > lastScrollY
  hidden.value = !scrollingDown && currentY > 80
  lastScrollY = currentY
}

onMounted(() => {
  lastScrollY = window.scrollY
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <header
    class="sticky top-0 z-50 h-18 border-b border-border bg-background transition-transform duration-300 ease-out"
    :class="hidden ? '-translate-y-full' : 'translate-y-0'"
  >
    <div class="mx-auto flex h-full max-w-[1180px] items-stretch justify-between px-4 md:px-6">
      <div class="flex items-stretch md:border-r md:border-border">
        <NuxtLink
          :to="localePath('/')"
          aria-label="maximejolivet"
          class="flex min-h-11 min-w-11 items-center gap-3 md:pr-6"
        >
          <UiLogoMark :size="42" class="text-foreground" />
          <span class="hidden font-sans text-base font-bold tracking-tight text-foreground md:block">maximejolivet</span>
        </NuxtLink>

        <span
          v-if="isAvailable"
          class="hidden items-center gap-2 pr-6 font-mono text-xs text-subtle md:inline-flex"
        >
          <span aria-hidden="true" class="size-2 animate-pulse-dot rounded-full bg-accent-text" />
          {{ $t('nav.available') }}
        </span>
      </div>

      <div class="flex items-stretch gap-4 font-mono text-sm md:gap-0">
        <nav class="hidden items-stretch md:flex">
          <NavigationNavLink
            v-for="item in HEADER_ITEMS"
            :key="item.id"
            class="h-full md:border-l md:border-border md:px-5"
            :to="item.to"
            :href="item.href"
            :hash="item.hash"
            :icon="item.icon"
            :icon-only="item.iconOnly"
            :open-chat="item.openChat"
            :sparkle="false"
            :rel="item.rel"
            :aria-label="item.iconOnly ? $t(item.labelKey) : undefined"
            large
          >
            <template v-if="!item.iconOnly">{{ $t(item.labelKey) }}</template>
          </NavigationNavLink>
        </nav>

        <UiButton :to="localePath('/cv')" rel="nofollow" variant="cta" size="cta" class="my-auto md:hidden">
          {{ $t('cv.read') }}
        </UiButton>

        <NuxtLink
          :to="localePath('/cv')"
          rel="nofollow"
          class="my-auto hidden min-h-11 items-center rounded-full border border-primary bg-primary px-6 py-2 lowercase font-sans font-semibold text-primary-foreground transition-colors hover:bg-primary/90 md:flex"
        >
          {{ $t('cv.read') }}
        </NuxtLink>

        <NavigationLocaleSwitcher class="my-auto hidden md:ml-6 md:flex" />

        <NavigationMobileMenu class="my-auto" />
      </div>
    </div>
  </header>
</template>
