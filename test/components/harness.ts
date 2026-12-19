import { flushPromises, mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { h as createElement, Suspense } from 'vue'
import type { Component } from 'vue'
import * as vue from 'vue'
import { vi } from 'vitest'
import { useChatIntro } from '~/composables/useChatIntro'
import { useCollapsible } from '~/composables/useCollapsible'
import { useExperienceLog } from '~/composables/useExperienceLog'
import { usePreferences } from '~/composables/usePreferences'
import { useThemeMode } from '~/composables/useThemeMode'
import { NuxtLink } from '#components'
import { logoMaskStyle } from '~/utils/logoMaskStyle'
import { prefersReducedMotion } from '~/utils/motion'
import { resolveDateLocale } from '~/utils/resolveDateLocale'
import { resolveIcon } from '~/utils/resolveIcon'
import { localizeProject } from '~/shared/utils/projects'
import { projectsForTech } from '~/utils/techProjectMatch'
import { useTypewriter } from '~/composables/useTypewriter'

// Every component of the project, registered under its Nuxt auto-import name
// (components/sections/HeroSection.vue -> SectionsHeroSection).
const componentModules = import.meta.glob('~/components/**/*.vue', { eager: true }) as Record<
  string,
  { default: Component }
>

function nuxtName(path: string) {
  const parts = path.replace(/^.*\/components\//, '').replace(/\.vue$/, '').split('/')
  return parts.map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join('')
}

const autoComponents: Record<string, Component> = {
  ...Object.fromEntries(
    Object.entries(componentModules).map(([path, mod]) => [nuxtName(path), mod.default]),
  ),
  NuxtLink,
  NuxtImg: (props: { src?: string, alt?: string }) => vue.h('img', { src: props.src, alt: props.alt }),
}

// Composables the components call without importing them: the real ones, with Nuxt's useState
// and Vue's lifecycle hooks in place of the framework.
const COMPOSABLES: Record<string, unknown> = {
  useChatIntro,
  useCollapsible,
  useExperienceLog,
  usePreferences,
  useThemeMode,
  useTypewriter,
}

// jsdom has no scrolling: the terminal scrolls to its last line after each command.
if (!Element.prototype.scrollTo) Element.prototype.scrollTo = () => {}

// jsdom lacks these browser APIs; the components use them for the intro, the scroll reveals and the native dialog.
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() { return [] }
}
globalThis.IntersectionObserver ??= IntersectionObserverStub as unknown as typeof IntersectionObserver
if (!HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function showModal() {
    this.open = true
  }
  HTMLDialogElement.prototype.close = function close() {
    this.open = false
    this.dispatchEvent(new Event('close'))
  }
}

// jsdom has no matchMedia; the components only read it to detect reduced motion or colour schemes.
if (!window.matchMedia) {
  window.matchMedia = (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }) as unknown as MediaQueryList
}

const UTILITIES = { localizeProject, logoMaskStyle, prefersReducedMotion, projectsForTech, resolveDateLocale, resolveIcon }

// The route the components see; specs set `testRoute.query` before mounting (e.g. `?cmd=whoami`).
export const testRoute: { path: string, params: Record<string, string>, query: Record<string, unknown>, name: string, fullPath: string } = {
  path: '/fr',
  params: {},
  query: {},
  name: 'index',
  fullPath: '/fr',
}

// Specs replace a global for one suite (e.g. the project list) by setting it here before mounting.
export const globalOverrides: Record<string, unknown> = {}

// Navigation is not under test here; specs assert on the call.
export const navigateTo = vi.fn()

export function installNuxtGlobals() {
  for (const [name, api] of Object.entries(vue)) {
    if (/^(ref|computed|watch|watchEffect|reactive|nextTick|onMounted|onUnmounted|onBeforeUnmount|resolveComponent|shallowRef)$/.test(name)) {
      vi.stubGlobal(name, api)
    }
  }
  vi.stubGlobal('useState', <T>(_key: string, init: () => T) => vue.ref(init()))
  vi.stubGlobal('useI18n', () => ({ t: (key: string) => key, te: () => false, locale: vue.ref('fr') }))
  vi.stubGlobal('useLocalePath', () => (path: string) => path)
  vi.stubGlobal('useSwitchLocalePath', () => (locale: string) => `/${locale}`)
  vi.stubGlobal('useRoute', () => testRoute)
  vi.stubGlobal('navigateTo', navigateTo)
  vi.stubGlobal('useRouter', () => ({ push: vi.fn(), replace: vi.fn() }))
  vi.stubGlobal('defineNuxtPlugin', <T>(setup: T) => setup)
  vi.stubGlobal('useHead', () => undefined)
  vi.stubGlobal('useSeoMeta', () => undefined)
  vi.stubGlobal('useRuntimeConfig', () => ({ public: {} }))
  vi.stubGlobal('useNuxtApp', () => ({ $i18n: undefined }))
  for (const [name, fn] of Object.entries({ ...COMPOSABLES, ...UTILITIES })) vi.stubGlobal(name, fn)
  // Projects come from Supabase in production; the specs use an empty list.
  vi.stubGlobal('useProjects', () => ({ data: vue.ref([]) }))
  vi.stubGlobal('useFetch', async () => ({ data: vue.ref({ activity: [] }) }))
  for (const [name, value] of Object.entries(globalOverrides)) vi.stubGlobal(name, value)
}

export function mountComponent(component: Component, options: Parameters<typeof mount>[1] = {}) {
  setActivePinia(createPinia())
  installNuxtGlobals()
  return mount(component, {
    ...options,
    global: {
      ...options.global,
      components: { ...autoComponents, ...(options.global?.components as object) },
      mocks: {
        $t: (key: string) => key,
        $localePath: (path: string) => path,
        ...UTILITIES,
        ...(options.global?.mocks as object),
      },
    },
  })
}

// Components with top-level `await` in setup only render inside <Suspense>.
export async function mountSuspended(component: Component, options: Parameters<typeof mount>[1] = {}) {
  const Wrapper = { render: () => createElement(Suspense, null, { default: () => createElement(component) }) }
  const wrapper = mountComponent(Wrapper as unknown as Component, options)
  await flushPromises()
  return wrapper
}
