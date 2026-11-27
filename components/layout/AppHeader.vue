<script setup lang="ts">
import { NAV_ITEMS } from '~/constants/nav'
import { AVAILABILITY_STATUS } from '~/constants/contact'

// The header and the footer show the main links only; recommendations stay in the mobile menu.
const HEADER_ITEMS = NAV_ITEMS.filter((item) => item.id !== 'recommendations')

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
    <div class="mx-auto flex h-full max-w-[1180px] items-center justify-between px-4 md:px-6">
      <div class="flex items-center gap-4">
        <NuxtLink :to="localePath('/')" aria-label="maximejolivet" class="flex min-h-11 min-w-11 items-center gap-3">
          <UiLogoMark :size="42" class="text-foreground" />
          <span class="font-sans text-base font-bold hidden md:block tracking-tight text-foreground">maximejolivet</span>
        </NuxtLink>

        <span
          v-if="isAvailable"
          class="hidden items-center gap-2 rounded-full border border-border px-3 py-1.5 font-mono text-xs font-semibold text-foreground md:inline-flex"
        >
          <span aria-hidden="true" class="size-2 animate-pulse-dot rounded-full bg-secondary" />
          {{ $t('nav.available') }}
        </span>
      </div>

      <div class="flex items-center gap-6 font-mono text-sm">
        <UiButton :to="localePath('/cv')" rel="nofollow" size="pill" class="md:hidden">
          {{ $t('cv.read') }}
        </UiButton>
        <nav class="hidden items-center gap-6 md:flex">
          <NavigationNavLink
            v-for="item in HEADER_ITEMS"
            :key="item.id"
            :to="item.to"
            :href="item.href"
            :hash="item.hash"
            :icon="item.icon"
            :icon-only="item.iconOnly"
            :open-chat="item.openChat"
            :sparkle="item.sparkle"
            :rel="item.rel"
            :aria-label="item.iconOnly ? $t(item.labelKey) : undefined"
            large
          >
            <template v-if="!item.iconOnly">{{ $t(item.labelKey) }}</template>
          </NavigationNavLink>
        </nav>

        <span aria-hidden="true" class="hidden text-border md:inline">|</span>

        <UiButton
          :to="localePath('/cv')"
          rel="nofollow"
          size="pill"
          icon="lucide:arrow-right"
          class="hidden md:inline-flex"
        >
          {{ $t('cv.read') }}
        </UiButton>

        <NavigationLocaleSwitcher class="hidden md:flex" />

        <NavigationMobileMenu />
      </div>
    </div>
  </header>
</template>
