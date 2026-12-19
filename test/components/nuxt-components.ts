// Stand-in for Nuxt's generated `#components` module: the real NuxtLink is not needed here.
import { defineComponent, h } from 'vue'

export const NuxtLink = defineComponent({
  props: { to: [String, Object] },
  render() {
    return h('a', { href: typeof this.to === 'string' ? this.to : '#' }, this.$slots.default?.())
  },
})
