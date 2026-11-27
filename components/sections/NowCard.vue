<script setup lang="ts">
interface ShippedItem {
  repo: string
  message: string
  date: string
  url: string
}

const props = defineProps<{
  item: 'building' | 'reading' | 'listening' | 'shipped'
  titleOverride?: string
  detailOverride?: string
  linkOverride?: string
  shippedItems?: ShippedItem[]
}>()

const { t } = useI18n()

const title = computed(() => props.titleOverride || t(`home.now.items.${props.item}.title`))
const detail = computed(() => props.detailOverride || t(`home.now.items.${props.item}.detail`))
</script>

<template>
  <div class="flex min-w-0 flex-col gap-2.5">
    <div class="font-mono text-[0.7188rem] font-bold tracking-[1.5px] text-panel-foreground/60">
      {{ $t(`home.now.items.${item}.label`) }}
    </div>

    <template v-if="item === 'shipped' && shippedItems?.length">
      <a
        v-for="shipped in shippedItems"
        :key="shipped.repo"
        :href="shipped.url"
        target="_blank"
        rel="noopener noreferrer"
        class="group -my-3 flex min-w-0 flex-col gap-0.5 py-3"
      >
        <div
          class="flex min-w-0 items-center gap-2 font-sans text-[1rem] leading-[1.4] font-semibold transition-colors group-hover:text-accent-on-panel"
        >
          <span class="size-2 shrink-0 animate-pulse-dot rounded-full bg-secondary" />
          <span class="truncate">{{ shipped.repo }}</span>
        </div>
        <div class="truncate font-mono text-xs leading-[1.5] text-panel-foreground/60">
          {{ shipped.message }}
        </div>
      <span class="sr-only">{{ $t('a11y.newWindow') }}</span></a>
    </template>

    <template v-else>
      <a
        v-if="linkOverride"
        :href="linkOverride"
        target="_blank"
        rel="noopener noreferrer"
        class="-my-3 flex min-w-0 items-center gap-2 py-3 font-sans text-[1rem] leading-[1.4] font-semibold transition-colors hover:text-accent-on-panel"
      >
        <span v-if="item === 'shipped'" class="size-2 shrink-0 animate-pulse-dot rounded-full bg-secondary" />
        <span class="truncate">{{ title }}</span>
      <span class="sr-only">{{ $t('a11y.newWindow') }}</span></a>
      <div v-else class="flex min-w-0 items-center gap-2 font-sans text-[1rem] leading-[1.4] font-semibold">
        <span v-if="item === 'shipped'" class="size-2 shrink-0 animate-pulse-dot rounded-full bg-secondary" />
        <span class="truncate">{{ title }}</span>
      </div>
      <div class="font-mono text-xs leading-[1.5] text-panel-foreground/60">
        {{ detail }}
      </div>
    </template>
  </div>
</template>
