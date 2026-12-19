<script setup lang="ts">
import { CONTRAST_PREFERENCES, MOTION_PREFERENCES, TEXT_SCALES } from '~/utils/preferences'

const { t } = useI18n()
const { preferences, preferencesOpen, set, reset } = usePreferences()

const dialogRef = ref<HTMLDialogElement | null>(null)

// Native <dialog>: focus is trapped and Escape closes it, which fires `close` below.
onMounted(() => dialogRef.value?.showModal())

// Unmounting removes the modal from the top layer; Escape closes the native dialog first and
// then lands here through its `close` event.
function close() {
  preferencesOpen.value = false
}

// Each setting is one line of settings.json: the key is the technical name, the value is a
// radio group, so the browser handles arrow keys and the single selection.
const settings = [
  { key: 'textScale', legend: 'preferences.textScale.label', options: TEXT_SCALES, labels: 'preferences.textScale.options' },
  { key: 'motion', legend: 'preferences.motion.label', options: MOTION_PREFERENCES, labels: 'preferences.motion.options' },
  { key: 'contrast', legend: 'preferences.contrast.label', options: CONTRAST_PREFERENCES, labels: 'preferences.contrast.options' },
] as const

const valueClass
  = 'flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-panel-foreground/40 px-4 font-mono text-sm font-semibold text-panel-foreground transition-colors peer-not-checked:hover:border-accent-on-panel peer-not-checked:hover:text-accent-on-panel peer-checked:border-accent-on-panel peer-checked:bg-accent-on-panel peer-checked:text-panel peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent-on-panel whitespace-nowrap'
</script>

<template>
  <dialog
    ref="dialogRef"
    aria-labelledby="preferences-title"
    class="m-auto w-[min(92vw,34rem)] border border-panel-foreground/15 bg-panel p-0 font-sans text-panel-foreground shadow-2xl backdrop:bg-black/60"
    @close="close"
  >
    <!-- Window bar: the file name is the panel's identity, as in the hero editor. -->
    <div class="flex items-center gap-2 border-b border-panel-foreground/10 bg-panel-2 py-1.5 pl-4 pr-1.5">
      <span aria-hidden="true" class="size-2.5 rounded-full bg-red-400/70" />
      <span aria-hidden="true" class="size-2.5 rounded-full bg-yellow-400/70" />
      <span aria-hidden="true" class="size-2.5 rounded-full bg-green-400/70" />
      <span aria-hidden="true" class="ml-2 font-mono text-xs text-panel-foreground/70">settings.json</span>
      <button
        type="button"
        :aria-label="t('preferences.close')"
        class="ml-auto flex size-11 shrink-0 items-center justify-center text-panel-foreground/70 transition-colors hover:text-accent-on-panel focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-on-panel"
        @click="close"
      >
        <UiAppIcon icon="lucide:x" class="size-5" />
      </button>
    </div>

    <div class="flex flex-col gap-6 p-6">
      <div class="flex flex-col gap-2">
        <h2 id="preferences-title" class="font-display text-2xl font-bold tracking-tight">
          {{ t('preferences.title') }}
        </h2>
        <p class="text-sm leading-[1.6] text-panel-foreground/80">
          {{ t('preferences.description') }}
        </p>
      </div>

      <div class="border border-panel-foreground/10 bg-panel-2/50 py-3 font-mono text-sm">
        <p aria-hidden="true" class="px-4 text-panel-foreground/60">{</p>

        <fieldset v-for="(setting, index) in settings" :key="setting.key" class="flex flex-col gap-2 px-4 py-2">
          <legend class="flex items-baseline gap-3">
            <span aria-hidden="true" class="w-6 shrink-0 text-right text-panel-foreground/40">{{ index + 2 }}</span>
            <span class="text-panel-foreground/80">"{{ setting.key }}":</span>
            <span class="sr-only">{{ t(setting.legend) }}</span>
          </legend>
          <div class="flex flex-wrap gap-2 pl-9">
            <label v-for="option in setting.options" :key="option" class="contents">
              <input
                type="radio"
                :name="setting.key"
                class="peer sr-only"
                :value="option"
                :checked="preferences[setting.key] === option"
                @change="set(setting.key, option)"
              >
              <span :class="valueClass">"{{ t(`${setting.labels}.${option}`) }}"</span>
            </label>
          </div>
        </fieldset>

        <p aria-hidden="true" class="px-4 text-panel-foreground/60">}</p>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3">
        <p class="text-xs text-panel-foreground/80">
          {{ t('preferences.storageNote') }}
        </p>
        <button
          type="button"
          class="min-h-11 px-2 text-sm font-semibold text-accent-on-panel underline underline-offset-4 decoration-2 transition-colors hover:text-panel-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-on-panel"
          @click="reset"
        >
          {{ t('preferences.reset') }}
        </button>
      </div>
    </div>
    <!-- The page cursor sits outside the dialog's top layer, so it would be hidden behind the modal.
         A copy inside the dialog keeps it visible; app.vue unmounts its own copy while this is open. -->
    <LayoutCustomCursor />
  </dialog>
</template>
