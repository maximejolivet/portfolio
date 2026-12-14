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

const textScaleOptions = TEXT_SCALES
const motionOptions = MOTION_PREFERENCES
const contrastOptions = CONTRAST_PREFERENCES

// Each setting is a radio group: the browser handles arrow keys and the single selection.
const fieldsetClass = 'flex flex-col gap-3 border-t border-panel-foreground/10 pt-5'
const legendClass = 'text-sm font-semibold text-panel-foreground'
const optionsClass = 'flex flex-wrap gap-2'
const optionClass
  = 'lowercase flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-full border border-panel-foreground/50 px-4 text-sm font-semibold text-panel-foreground transition-colors peer-not-checked:hover:border-accent-on-panel peer-not-checked:hover:text-accent-on-panel whitespace-nowrap peer-checked:border-accent-on-panel peer-checked:bg-accent-on-panel peer-checked:text-panel peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent-on-panel'
</script>

<template>
  <dialog
    ref="dialogRef"
    aria-labelledby="preferences-title"
    class="m-auto w-[min(92vw,32rem)] border border-panel-foreground/15 bg-panel p-0 font-sans text-panel-foreground shadow-2xl backdrop:bg-black/60"
    @close="close"
  >
    <!-- Window bar, like the hero editor: the file tab is the panel's identity, not content. -->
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
      <div class="flex flex-col gap-1">
        <h2 id="preferences-title" class="text-xl font-bold tracking-tight">
          {{ t('preferences.title') }}
        </h2>
        <p class="text-sm text-panel-foreground/80">
          {{ t('preferences.description') }}
        </p>
      </div>

      <fieldset :class="fieldsetClass">
        <legend :class="legendClass">
          {{ t('preferences.textScale.label') }}
        </legend>
        <div :class="optionsClass">
          <label v-for="option in textScaleOptions" :key="option" class="contents">
            <input
              type="radio"
              name="textScale"
              class="peer sr-only"
              :value="option"
              :checked="preferences.textScale === option"
              @change="set('textScale', option)"
            >
            <span :class="optionClass">{{ t(`preferences.textScale.options.${option}`) }}</span>
          </label>
        </div>
      </fieldset>

      <fieldset :class="fieldsetClass">
        <legend :class="legendClass">
          {{ t('preferences.motion.label') }}
        </legend>
        <div :class="optionsClass">
          <label v-for="option in motionOptions" :key="option" class="contents">
            <input
              type="radio"
              name="motion"
              class="peer sr-only"
              :value="option"
              :checked="preferences.motion === option"
              @change="set('motion', option)"
            >
            <span :class="optionClass">{{ t(`preferences.motion.options.${option}`) }}</span>
          </label>
        </div>
      </fieldset>

      <fieldset :class="fieldsetClass">
        <legend :class="legendClass">
          {{ t('preferences.contrast.label') }}
        </legend>
        <div :class="optionsClass">
          <label v-for="option in contrastOptions" :key="option" class="contents">
            <input
              type="radio"
              name="contrast"
              class="peer sr-only"
              :value="option"
              :checked="preferences.contrast === option"
              @change="set('contrast', option)"
            >
            <span :class="optionClass">{{ t(`preferences.contrast.options.${option}`) }}</span>
          </label>
        </div>
      </fieldset>

      <div class="flex flex-wrap items-center justify-between gap-3 border-t border-panel-foreground/10 pt-5">
        <p class="text-xs text-panel-foreground/80">
          {{ t('preferences.storageNote') }}
        </p>
        <button
          type="button"
          class="lowercase min-h-11 px-2 text-sm font-semibold text-accent-on-panel underline underline-offset-4 decoration-2 transition-colors hover:text-panel-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-on-panel"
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
