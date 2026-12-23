// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: false },

  modules: ['@nuxtjs/tailwindcss'],

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title:
        'Shreebhumija | Organic Cotton, Ashwagandha, Turmeric, Psyllium & Farm-to-Market B2B',
      meta: [
        {
          name: 'description',
          content:
            'Shreebhumija deals in certified organic cotton, ashwagandha, khas khas (poppy seeds), turmeric, forest produce, and psyllium (isabgol). We help farmers grow on-farm and connect directly with B2B marketplaces across India, Tanzania, East Africa, and West Africa.',
        },
        {
          name: 'keywords',
          content:
            'Shreebhumija, organic cotton supplier India, organic cotton, farm to marketplace India, organic ashwagandha wholesale, khas khas poppy seeds supplier, organic turmeric bulk exporter, organic forest produce India, organic psyllium husk isabgol supplier, bulk organic commodities B2B, India Tanzania East Africa West Africa agri trade',
        },
        { name: 'robots', content: 'index, follow' },
        { name: 'theme-color', content: '#1A4D2E' },
        {
          property: 'og:title',
          content:
            'Shreebhumija | Organic Cotton & Direct Farm-to-Market B2B',
        },
        {
          property: 'og:description',
          content:
            'Deals in organic cotton, ashwagandha, khas khas, turmeric, forest produce, and psyllium. Helping farmers grow and find suitable B2B marketplaces.',
        },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Shreebhumija',
            description:
              'Shreebhumija deals in organic cotton, ashwagandha, khas khas, turmeric, forest produce, and psyllium, helping farmers grow on-farm and connect with suitable B2B marketplaces.',
            areaServed: ['India', 'Tanzania', 'East Africa', 'West Africa'],
            knowsAbout: [
              'Organic Cotton',
              'Organic Ashwagandha',
              'Khas Khas (Poppy Seeds)',
              'Organic Turmeric',
              'Forest Produce',
              'Organic Psyllium (Isabgol)',
            ],
          }),
        },
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/images/logo.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Gelasio:wght@600;700&family=Merriweather+Sans:wght@400;500;600;700&family=Source+Code+Pro:wght@500;600&display=swap',
        },
      ],
    },
  },

  runtimeConfig: {
    smtpHost: process.env.NUXT_SMTP_HOST || '',
    smtpPort: Number(process.env.NUXT_SMTP_PORT || 587),
    smtpSecure: process.env.NUXT_SMTP_SECURE === 'true',
    smtpUser: process.env.NUXT_SMTP_USER || '',
    smtpPass: process.env.NUXT_SMTP_PASS || '',
    smtpFrom: process.env.NUXT_SMTP_FROM || 'noreply@shreebhumijafpo.in',
    contactToEmail: process.env.NUXT_CONTACT_TO_EMAIL || 'trade@shreebhumijafpo.in',
  },
})
