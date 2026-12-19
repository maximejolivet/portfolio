<script setup lang="ts">
const { t } = useI18n()

// Parallel string arrays per field (profileSection.educationTitles.0, ...), the same pattern as
// the experience points. Lengths match the locale files.
const education = [0, 1, 2]
const languages = [0]
const softSkills = [0, 1, 2, 3, 4, 5, 6, 7]
const interests = [0, 1, 2, 3, 4, 5]
</script>

<template>
  <LayoutPageSection id="profil" class="pt-24">
    <UiContainer>
      <div class="mb-2 font-mono text-xs font-semibold text-subtle">
        {{ $t('profileSection.eyebrow') }}
      </div>
      <UiSectionHeading
        :title="$t('profileSection.educationTitle')"
        icon="lucide:graduation-cap"
        diamond="gold"
      />

      <ol class="grid gap-5 md:grid-cols-3">
        <li v-for="i in education" :key="i" class="flex flex-col gap-1 border-l-2 border-accent pl-4">
          <span class="font-mono text-xs text-subtle">{{ t(`profileSection.educationPeriods.${i}`) }}</span>
          <h3 class="font-display text-base font-bold text-foreground">{{ t(`profileSection.educationTitles.${i}`) }}</h3>
          <p class="font-sans text-base text-muted-foreground">{{ t(`profileSection.educationOrganizations.${i}`) }}</p>
          <p v-if="t(`profileSection.educationDetails.${i}`)" class="font-sans text-base text-subtle">
            {{ t(`profileSection.educationDetails.${i}`) }}
          </p>
        </li>
      </ol>

      <div class="mt-14 grid gap-10 md:grid-cols-3">
        <div>
          <h3 class="mb-4 font-display text-lg font-bold text-foreground">{{ $t('profileSection.languagesTitle') }}</h3>
          <ul class="flex flex-col gap-2">
            <li v-for="i in languages" :key="i" class="font-sans text-base text-muted-foreground">
              <span class="font-semibold text-foreground">{{ t(`profileSection.languageNames.${i}`) }}</span>
              : {{ t(`profileSection.languageDetails.${i}`) }}
            </li>
          </ul>
        </div>

        <div>
          <h3 class="mb-4 font-display text-lg font-bold text-foreground">{{ $t('profileSection.softSkillsTitle') }}</h3>
          <ul class="flex flex-wrap gap-2">
            <li
              v-for="i in softSkills"
              :key="i"
              class="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground"
            >
              {{ t(`profileSection.softSkills.${i}`) }}
            </li>
          </ul>
        </div>

        <div>
          <h3 class="mb-4 font-display text-lg font-bold text-foreground">{{ $t('profileSection.interestsTitle') }}</h3>
          <ul class="flex flex-col gap-2">
            <li v-for="i in interests" :key="i" class="font-sans text-base text-muted-foreground">
              {{ t(`profileSection.interests.${i}`) }}
            </li>
          </ul>
        </div>
      </div>
    </UiContainer>
  </LayoutPageSection>
</template>
