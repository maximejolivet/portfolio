// Matomo in anonymous mode: no cookie, and nothing is loaded or sent when the browser
// sends Do Not Track. Inactive until NUXT_PUBLIC_MATOMO_URL and NUXT_PUBLIC_MATOMO_SITE_ID are set.
declare global {
  interface Window {
    _paq?: unknown[][]
  }
}

export default defineNuxtPlugin(() => {
  const { matomoUrl, matomoSiteId } = useRuntimeConfig().public
  const doNotTrack = navigator.doNotTrack === '1' || navigator.doNotTrack === 'yes'
  if (!matomoUrl || !matomoSiteId || doNotTrack) return

  const base = matomoUrl.endsWith('/') ? matomoUrl : `${matomoUrl}/`
  const _paq = (window._paq = window._paq || [])
  _paq.push(['disableCookies'])
  _paq.push(['setTrackerUrl', `${base}matomo.php`])
  _paq.push(['setSiteId', matomoSiteId])

  const script = document.createElement('script')
  script.async = true
  script.src = `${base}matomo.js`
  document.head.appendChild(script)

  // Client-side navigation does not reload the page, so each route change is a page view.
  let lastPath = ''
  const track = (path: string) => {
    if (path === lastPath) return
    lastPath = path
    void nextTick(() => {
      _paq.push(['setCustomUrl', `${location.origin}${path}`])
      _paq.push(['setDocumentTitle', document.title])
      _paq.push(['trackPageView'])
    })
  }

  const router = useRouter()
  router.afterEach((to) => track(to.fullPath))
  void router.isReady().then(() => track(router.currentRoute.value.fullPath))
})
