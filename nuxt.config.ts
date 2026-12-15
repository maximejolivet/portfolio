import { execSync } from 'node:child_process'
import { readdirSync, readFileSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import type { Plugin } from 'vite'
import routes from './routes.json'
import { NUXT_IMAGE_ONERROR_HASH } from './constants/csp'

// Matomo's script and beacon host, allowed in the CSP below. Empty while Matomo is not configured.
const matomoSources = process.env.NUXT_PUBLIC_MATOMO_URL
  ? [new URL(process.env.NUXT_PUBLIC_MATOMO_URL).origin]
  : []

// pdfjs-viewer-element resolves its own pdf.js core module, viewer module
// and both theme stylesheets with `new URL("./file", "" + import.meta.url)`.
// The string concatenation is deliberate upstream (it avoids bundlers that
// don't support import.meta.url at all), but it defeats Vite's static
// analysis, which only recognizes the literal `new URL(<string>,
// import.meta.url)` form - so these four never get bundled/hashed/copied,
// and 404 in production (dev works because the package isn't pre-bundled,
// see vite.optimizeDeps.exclude below, so import.meta.url still points at
// the real node_modules files). Rewriting the concatenation away lets Vite
// recognize the pattern and treat these exactly like any other bundled
// asset - copying them into the output with a normal content hash - same
// as everything else in the app. The worker file has its own explicit
// worker-src override for an unrelated Safari issue (see pages/cv.vue) and
// isn't affected by this either way.
function fixPdfjsViewerElementAssetUrls(): Plugin {
  return {
    name: 'fix-pdfjs-viewer-element-asset-urls',
    transform(code, id) {
      if (!id.includes('pdfjs-viewer-element') || !code.includes('+import.meta.url)')) return
      return code.replace(
        /new URL\("\.\/([^"]+)",\s*""\s*\+\s*import\.meta\.url\)/g,
        'new URL("./$1", import.meta.url)',
      )
    },
  }
}

// viewer.css (bundled by the plugin above) references its toolbar icons
// with plain relative `url(images/foo.svg)`, resolved by the browser
// against viewer.css's own served location - so those icons need to exist,
// unhashed, in an images/ folder next to it. Vite's CSS asset pipeline only
// rewrites url() in CSS it imports as a module; a CSS file only reached via
// new URL() (as this one is) is copied as an opaque blob, so those
// references are never seen or rewritten. Emitting the source images
// directly as build assets is the one mechanism guaranteed to land them in
// the real output next to every other bundled asset. Build-only (`apply:
// 'build'`): this.emitFile() isn't supported in dev/serve mode, and isn't
// needed there either - the package is excluded from optimizeDeps (see
// vite.optimizeDeps.exclude below), so dev serves it straight from
// node_modules, images included.
function copyPdfjsViewerImages(): Plugin {
  return {
    name: 'copy-pdfjs-viewer-images',
    apply: 'build',
    buildStart() {
      const dir = 'node_modules/pdfjs-viewer-element/dist/images'
      for (const file of readdirSync(dir)) {
        this.emitFile({
          type: 'asset',
          fileName: `_nuxt/images/${file}`,
          source: readFileSync(`${dir}/${file}`),
        })
      }
    },
  }
}

function resolveCommitSha(): string {
  if (process.env.VERCEL_GIT_COMMIT_SHA) return process.env.VERCEL_GIT_COMMIT_SHA
  try {
    return execSync('git rev-parse HEAD').toString().trim()
  }
  catch {
    return ''
  }
}

// Captured once when this config is evaluated at build time (not per-request).
function resolveBuildDate(): string {
  return new Date().toISOString()
}

// Devtools only run locally: never on a production build (Vercel) or a static generate.
const isLocal = process.env.NODE_ENV !== 'production'

export default defineNuxtConfig({
  modules: [
    'nuxt-security',
    '@nuxt/eslint',
    '@nuxtjs/i18n',
    '@nuxtjs/sitemap',
    '@nuxt/image',
    '@nuxtjs/google-fonts',
  ],

  devtools: {
    enabled: isLocal,
    disableAuthorization: isLocal,
  },

  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: 'Maxime Jolivet - Développeur web',
      link: [
        { rel: 'icon', type: 'image/ico', href: '/favicon.ico' },
        { rel: 'author', href: '/humans.txt' },
      ],
      meta: [
        { name: 'description', content: 'Développeur web, Webdesigner' },
      ],
    },
  },

  css: ['~/assets/css/main.css'],

  vue: {
    compilerOptions: {
      isCustomElement: (tag) => tag === 'pdfjs-viewer-element' || tag.startsWith('swiper-'),
    },
  },

  site: {
    url: 'https://www.maxime.bzh',
  },

  runtimeConfig: {
    public: {
      supabaseUrl: '',
      supabaseKey: '',
      matomoUrl: '',
      matomoSiteId: '',
      appVersion: process.env.npm_package_version ?? '',
      commitSha: resolveCommitSha(),
      buildDate: resolveBuildDate(),
    },
  },

  routeRules: {
    // pdfjs-viewer-element bootstraps its viewer by injecting unnonced inline
    // <script> tags into an internal srcdoc iframe. Chrome/Firefox allow this
    // via 'strict-dynamic' (script-inserted scripts inherit trust), but Safari
    // doesn't implement 'strict-dynamic' at all, and the global nonce disables
    // 'unsafe-inline' as a fallback per CSP2 rules - so those scripts get
    // silently blocked and the CV never renders. Drop nonce/strict-dynamic for
    // this route so 'unsafe-inline' is actually honored in Safari too.
    // Dropping 'strict-dynamic' also drops its blanket trust of scripts loaded
    // sitewide (the ia.maxime.bzh widget, Matomo), so those hosts are listed
    // explicitly here.
    '/fr/cv': {
      security: {
        headers: {
          contentSecurityPolicy: {
            'script-src': [
              '\'self\'',
              '\'unsafe-inline\'',
              'https://ia.maxime.bzh',
              ...matomoSources,
            ],
          },
        },
      },
    },
    '/en/cv': {
      security: {
        headers: {
          contentSecurityPolicy: {
            'script-src': [
              '\'self\'',
              '\'unsafe-inline\'',
              'https://ia.maxime.bzh',
              ...matomoSources,
            ],
          },
        },
      },
    },
  },

  devServer: {
    port: 8000,
  },

  experimental: {
    viewTransition: true,
  },
  compatibilityDate: '2026-12-14',

  vite: {
    plugins: [tailwindcss(), fixPdfjsViewerElementAssetUrls(), copyPdfjsViewerImages()],
    optimizeDeps: {
      exclude: ['pdfjs-viewer-element'],
    },
  },

  typescript: {
    tsConfig: {
      compilerOptions: {
        strict: true,
      },
    },
  },

  eslint: {
    config: {
      stylistic: {
        indent: 2,
        semi: false,
        quotes: 'single',
        quoteProps: 'consistent-as-needed',
        commaDangle: 'always-multiline',
        blockSpacing: true,
        arrowParens: true,
      },
    },
  },

  googleFonts: {
    download: true,
    display: 'swap',
    families: {
      'Space Grotesk': [500, 600, 700],
      'JetBrains Mono': {
        wght: [400, 500, 700],
        ital: [400],
      },
    },
  },
  i18n: {
    baseUrl: 'https://www.maxime.bzh',
    strategy: 'prefix',
    defaultLocale: 'fr',
    locales: [
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
      { code: 'fr', language: 'fr-FR', name: 'French', file: 'fr.json' },
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root', // recommended
    },
    customRoutes: 'config', // disable custom route with page components
    // routes.json values type as plain `string` once imported, but @nuxtjs/i18n's
    // typed `pages` option expects each locale path as a `/${string}` literal.
    pages: routes as Record<string, Partial<Record<'en' | 'fr', false | `/${string}`>>>,
  },

  security: {
    nonce: true,
    rateLimiter: false,
    csrf: true,
    headers: {
      crossOriginEmbedderPolicy: false,
      // One year (was ~6 months by default). `preload` is deliberately left
      // out: adding it also needs a manual submission at hstspreload.org.
      strictTransportSecurity: {
        maxAge: 31536000,
        includeSubdomains: true,
      },
      contentSecurityPolicy: {
        'script-src': [
          // self             => Fallback value, will be ignored by most modern browsers (level 3)
          // (no 'unsafe-inline': browsers that honour the nonce ignore it anyway,
          // so listing it only weakened the policy for browsers without nonce support)
          // strict-dynamic   => Strict CSP via 'strict-dynamic', supported by most modern browsers (level 3)
          // nonce-{{nonce}}  => Enables CSP nonce support for scripts in SSR mode, supported by almost any browser (level 2)
          '\'self\'',
          '\'strict-dynamic\'',
          '\'nonce-{{nonce}}\'',
          'https://ia.maxime.bzh',
          ...matomoSources,
        ],
        'style-src': [
          // self           => Enables loading of stylesheets hosted on same origin
          // unsafe-inline  => Recommended default for most Nuxt apps
          '\'self\'',
          '\'unsafe-inline\'',
        ],
        // img-src => Add relevant https://... sources if you load images from external sources
        'base-uri': ['\'none\''],
        'img-src': [
          '\'self\'',
          'data:',
          'blob:',
          '*.supabase.co',
          ...matomoSources,
        ],
        'connect-src': [
          '\'self\'',
          '*.supabase.co',
          'https://ia.maxime.bzh',
          ...matomoSources,
        ],
        'font-src': ['\'self\'', 'data:'],
        // worker-src => explicit, since Safari/WebKit doesn't reliably fall back
        // to script-src for Worker construction when this is left unset -
        // needed for pdf.js's worker on /cv (pdfjs-viewer-element), which
        // constructs its worker from a blob: URL rather than a same-origin file.
        'worker-src': ['\'self\'', 'blob:'],
        'object-src': ['\'none\''],
        // Only the hashed handler @nuxt/image injects on SSR images (its fallback
        // logic); 'none' can't be combined with other sources, so it's replaced.
        'script-src-attr': [
          '\'unsafe-hashes\'',
          NUXT_IMAGE_ONERROR_HASH,
        ],
        'frame-src': ['\'self\'', 'https://ia.maxime.bzh'],
        'frame-ancestors': ['\'self\''],
        'upgrade-insecure-requests': true,
      },
      permissionsPolicy: {
        camera: ['self'],
      },
    },
  },

  sitemap: {
    // Project detail routes are dynamic (Supabase-backed, no static params),
    // so Nuxt's page scanner never finds them on its own - this source adds
    // the indexable ones (personal projects) from the database. The blog is
    // entirely noindex'd (see pages/blog/**), so it isn't added here.
    // See server/api/__sitemap__/urls.ts.
    sources: ['/api/__sitemap__/urls'],
    // Every route below sets its own `noindex, nofollow` via useHead (see
    // pages/**) - keep this list in sync with that set of pages, or Google
    // Search Console flags them as "Submitted URL marked noindex". One
    // pattern per locale's translated path (routes.json), since Nuxt's page
    // scanner can't be told "exclude this route name across all locales".
    // Pro-category project detail pages are simply never added as sitemap
    // entries in the first place (see the dynamic source above), so they
    // don't need an exclude pattern of their own.
    exclude: [
      '/*/projets', '/*/projects',
      '/*/cv',
      '/*/accessibilite', '/*/accessibility',
      '/*/mentions-legales', '/*/legal-notice',
      '/*/nouveautes', '/*/changelog',
      '/*/blog',
    ],
  },
})
