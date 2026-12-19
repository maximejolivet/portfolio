<script setup lang="ts">
import { AVAILABILITY_STATUS } from '~/constants/contact'
import { NAV_ITEMS } from '~/constants/nav'

const isAvailable = AVAILABILITY_STATUS === 'open_to_work'

const localePath = useLocalePath()
const { openChat } = useChatIntro()
const { preferencesOpen } = usePreferences()

// Only the labelled items: the icon-only home link is already the header's logo.
const siteLinks = NAV_ITEMS.filter((item) => !item.iconOnly)

function onChatClick(event: MouseEvent, shouldOpenChat?: boolean) {
  if (!shouldOpenChat) return
  event.preventDefault()
  openChat()
}

function scrollToTop() {
  window.scrollTo({ top: 0, left: 0 })
}

// Links are quiet until hovered: the underline appears on hover or focus, in the text colour.
const linkClass = 'inline-flex min-h-11 items-center font-sans text-base text-foreground underline-offset-4 decoration-2 transition-colors hover:text-accent-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'
</script>

<template>
  <footer class="border-t border-border bg-background text-foreground">
    <div class="mx-auto max-w-[1180px] px-4 md:px-6">
      <div class="grid md:grid-cols-[1fr_16rem_14rem]">
        <!-- identity: the name is the signature of the footer, beside the logo -->
        <div class="flex flex-col gap-10 py-16 md:py-20 md:pr-10">
          <div class="flex items-center gap-4 sm:gap-6">
            <UiLogoMark :size="56" class="shrink-0 text-foreground sm:size-[72px] md:size-[96px]" />
            <p
              class="font-sans text-[clamp(1.75rem,3.2vw,3rem)] font-semibold leading-none tracking-[-0.03em] whitespace-nowrap text-foreground"
            >
              Maxime Jolivet
            </p>
          </div>

          <div class="flex flex-col gap-2 font-sans text-base text-muted-foreground">
            <p class="font-semibold text-foreground">{{ $t('footer.taglineRole') }}</p>
            <p>{{ $t('footer.taglineDetails') }}</p>
            <p class="flex flex-wrap items-center gap-x-2 gap-y-1">
              {{ $t('footer.madeInPrefix') }}
              <img
                src="/flag-br.svg"
                :alt="$t('footer.madeInPlace')"
                width="29"
                height="20"
                class="footer-flag h-6 w-auto"
              />
              {{ $t('footer.madeInSuffix') }}
            </p>
            <p v-if="isAvailable" class="flex items-center gap-2">
              <span aria-hidden="true" class="size-2 animate-pulse-dot rounded-full bg-accent-text" />
              {{ $t('home.contact.availability') }}
            </p>
          </div>
        </div>

        <!-- site links -->
        <nav
          :aria-label="$t('footer.navLabel')"
          class="border-t border-border md:border-l md:border-t-0 md:px-8 md:py-20"
        >
          <ul class="divide-y divide-border">
            <li v-for="item in siteLinks" :key="item.id">
              <a
                v-if="item.href"
                :href="item.href"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center py-1"
                :class="linkClass"
                @click="onChatClick($event, item.openChat)"
              >
                {{ $t(item.labelKey) }}<span class="sr-only">{{ $t('a11y.newWindow') }}</span>
              </a>
              <NuxtLink
                v-else
                :to="item.hash ? { path: localePath(item.to), hash: item.hash } : localePath(item.to)"
                class="flex items-center py-1"
                :class="linkClass"
              >
                {{ $t(item.labelKey) }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <!-- legal and settings -->
        <nav class="border-t border-border md:border-l md:border-t-0 md:px-8 md:py-20">
          <ul class="divide-y divide-border">
            <li>
              <NuxtLink :to="localePath('mentions-legales')" rel="nofollow" class="flex items-center py-1" :class="linkClass">
                {{ $t('footer.legalMentions') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink :to="localePath('accessibilite')" rel="nofollow" class="flex items-center py-1" :class="linkClass">
                {{ $t('footer.accessibility') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink :to="localePath('changelog')" rel="nofollow" class="flex items-center py-1" :class="linkClass">
                {{ $t('footer.changelog') }}
              </NuxtLink>
            </li>
          </ul>
        </nav>
      </div>

      <!-- bottom row: theme and language on the left, back to top on the right -->
      <div class="flex items-center justify-between gap-4 border-t border-border py-5">
        <div class="flex items-center gap-3">
          <NavigationThemeToggle />
          <button
            type="button"
            class="rounded-full flex size-11 cursor-pointer items-center justify-center border border-border text-foreground transition-colors hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            :aria-label="$t('footer.displayPreferences')"
            :title="$t('footer.displayPreferences')"
            @click="preferencesOpen = true"
          >
            <UiPreferencesIcon :size="20" />
          </button>
          <NavigationLocaleSwitcher />
        </div>
        <button
          type="button"
          class="rounded-full hidden min-h-11 items-center font-sans text-sm text-muted-foreground underline-offset-4 decoration-2 transition-colors hover:text-accent-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:inline-flex"
          @click="scrollToTop"
        >
          {{ $t('footer.backToTop') }}
        </button>
      </div>
    </div>
  </footer>
</template>
