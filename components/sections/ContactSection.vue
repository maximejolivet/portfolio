<script setup lang="ts">
import { BOOKING_URL, CONTACT_EMAIL } from '~/constants/contact'
import { SOCIAL_LINKS } from '~/constants/social'
</script>

<template>
  <LayoutPageSection
    id="contact"
    class="flex flex-col items-center gap-5 py-14 md:py-28 text-center"
  >
    <UiLogoMark :size="88" class="mx-auto mb-8 text-accent-text" />
    <span class="font-mono text-[0.875rem] font-bold text-accent-text">{{
      $t('home.contact.eyebrow')
    }}</span>
    <h2
      class="text-balance font-sans text-[clamp(2.375rem,4.6vw,3.5rem)] font-bold leading-[1.05] tracking-[-1.8px] text-foreground"
    >
      {{ $t('home.contact.title') }}<span class="text-accent-text">.</span>
    </h2>
    <p
      class="max-w-[500px] py-8 mx-auto text-pretty font-sans text-[1rem] leading-[1.7] text-muted-foreground"
    >
      {{ $t('home.contact.subtitle') }}<br />
      {{ $t('home.contact.subtitleSecondary') }}<br />
      {{ $t('home.contact.subtitleTertiary') }}
    </p>
    <div class="mt-2 flex flex-wrap items-center justify-center gap-6">
      <UiButton :href="`mailto:${CONTACT_EMAIL}`" variant="cta" size="cta">
        {{ CONTACT_EMAIL }}
      </UiButton>
      <UiButton :href="BOOKING_URL" variant="cta-outline" size="cta" icon="lucide:external-link">
        {{ $t('home.contact.bookCall') }}
      </UiButton>
    </div>
    <div class="mt-8 flex items-center justify-center gap-6">
      <a
        v-for="social in SOCIAL_LINKS"
        :key="social.id"
        :href="social.href"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex min-h-11 items-center gap-1 font-mono text-[0.875rem] font-semibold text-muted-foreground hover:text-accent-text"
      >
        {{ social.label }}
        <UiAppIcon icon="lucide:external-link" class="size-3.5" />
      <span class="sr-only">{{ $t('a11y.newWindow') }}</span></a>
    </div>
  </LayoutPageSection>
</template>
