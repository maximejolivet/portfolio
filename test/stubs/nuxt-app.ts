// Stand-in for Nuxt's `#app` module: a plugin is its setup function outside Nuxt.
export function defineNuxtPlugin<T extends (...args: never[]) => unknown>(setup: T): T {
  return setup
}
