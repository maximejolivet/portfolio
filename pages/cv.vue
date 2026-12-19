<script setup>
definePageMeta({
  layout: 'fullscreen',
})

const { t } = useI18n()

const pdfViewer = ref(null)

// Safari/WebKit fails to resolve a root-relative worker-src ("/generated/...")
// from inside the viewer's srcdoc iframe ("Module name ... does not resolve
// to a valid URL"), because that iframe's base URI isn't the page's origin
// there. A fully-qualified absolute URL sidesteps relative resolution
// entirely, so it works regardless of the iframe's base URI.
const workerSrc = typeof window !== 'undefined'
  ? `${window.location.origin}/generated/pdf.worker.min.mjs`
  : undefined

onMounted(async () => {
  // The PDF viewer (~2 MB of pdf.js) is only needed on this page, so it is
  // loaded here rather than from a global plugin that every page would pay for.
  await import('@missing-elements/pdfjs-viewer')

  // Open the sidebar on the page thumbnails (pdf.js sidebar view 1) when the document loads.
  pdfViewer.value?.setViewerOptions({ sidebarViewOnLoad: 1 })
})

useHead({
  meta: [{ name: 'robots', content: 'noindex, nofollow' }],
})

useSeoMeta({
  title: () => t('seo.cvTitle'),
  ogTitle: () => t('seo.cvOgTitle'),
  description: () => t('seo.cvDescription'),
  ogDescription: () => t('seo.cvDescription'),
  ogImage: 'https://www.maxime.bzh/open-graph-maximejolivet.jpg',
  ogType: 'website',
  twitterCard: 'summary_large_image',
})
</script>

<template>
  <div>
    <h1 class="sr-only">Maxime Jolivet · Curriculum vitæ</h1>
    <pdfjs-viewer-element
      ref="pdfViewer"
      src="/cv-maximejolivet-developpeur-web-fullstack-senior-lead-dev-php-symfony-drupal-wordpress-javascript-vuejs-ia.pdf"
      :worker-src="workerSrc" viewer-css-theme="DARK" zoom="auto" pagemode="thumbs" class="block h-[calc(100dvh-4.5rem)] w-full"
    />

  </div>
</template>
