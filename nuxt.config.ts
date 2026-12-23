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
            'Shreebhumija empowers farmers to grow certified organic crops on-farm and connects them to global B2B marketplaces—supplying organic cotton, ashwagandha, khas khas, turmeric, forest produce, and psyllium worldwide from India, Tanzania, Uganda, and East Africa.',
        },
        {
          name: 'keywords',
          content:
            'Shreebhumija, organic cotton supplier India, organic cotton exporter Dhamnod Madhya Pradesh, farm to marketplace India, organic ashwagandha wholesale, khas khas poppy seeds supplier, organic turmeric haldi bulk exporter, organic forest produce India, organic psyllium husk isabgol supplier, bulk organic commodities B2B, India Tanzania Uganda East Africa West Africa organic farming',
        },
        { name: 'robots', content: 'index, follow, max-image-preview:large' },
        { name: 'theme-color', content: '#1A4D2E' },
        {
          property: 'og:site_name',
          content: 'Shreebhumija',
        },
        {
          property: 'og:locale',
          content: 'en_IN',
        },
        {
          property: 'og:url',
          content: 'https://shreebhumija.com/',
        },
        {
          property: 'og:title',
          content:
            'Shreebhumija | Organic Cotton, Ashwagandha, Turmeric & Farm-to-Market B2B Supply',
        },
        {
          property: 'og:description',
          content:
            'Headquartered in India with organic farming across India, Tanzania, Uganda, and East Africa. Supplying organic cotton, ashwagandha, khas khas, turmeric, forest produce, psyllium, and more worldwide.',
        },
        {
          property: 'og:image',
          content: 'https://shreebhumija.com/images/logo.png',
        },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Organization',
                '@id': 'https://shreebhumija.com/#organization',
                name: 'Shreebhumija',
                url: 'https://shreebhumija.com/',
                logo: 'https://shreebhumija.com/images/logo.png',
                email: 'contact@shreebhumija.com',
                telephone: '+91-99219-09981',
                description:
                  'Shreebhumija empowers farmers to grow certified organic crops on-farm and connects them to commercial B2B marketplaces worldwide—supplying organic cotton, ashwagandha, khas khas, turmeric, forest produce, psyllium, and many more.',
                address: {
                  '@type': 'PostalAddress',
                  streetAddress: 'A.B Road Above Punjab National Bank',
                  addressLocality: 'Dhamnod',
                  addressRegion: 'Madhya Pradesh',
                  postalCode: '454552',
                  addressCountry: 'IN',
                },
                areaServed: 'Worldwide',
              },
              {
                '@type': 'WebSite',
                '@id': 'https://shreebhumija.com/#website',
                url: 'https://shreebhumija.com/',
                name: 'Shreebhumija',
                publisher: { '@id': 'https://shreebhumija.com/#organization' },
              },
              {
                '@type': 'ItemList',
                name: 'Shreebhumija Organic Commodities',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Organic Cotton' },
                  { '@type': 'ListItem', position: 2, name: 'Ashwagandha' },
                  { '@type': 'ListItem', position: 3, name: 'Khas Khas (Poppy Seeds)' },
                  { '@type': 'ListItem', position: 4, name: 'Turmeric (Haldi)' },
                  { '@type': 'ListItem', position: 5, name: 'Forest Produce' },
                  { '@type': 'ListItem', position: 6, name: 'Psyllium (Isabgol)' },
                ],
              },
              {
                '@type': 'FAQPage',
                mainEntity: [
                  {
                    '@type': 'Question',
                    name: 'What organic commodities does Shreebhumija supply?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'Shreebhumija specializes in organic cotton, ashwagandha, khas khas (poppy seeds), turmeric (haldi), forest produce, and psyllium (isabgol), as well as additional seasonal organic crops on enquiry.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'Where are Shreebhumija farms and offices located?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'Our Head Office is in Dhamnod, Madhya Pradesh, India, with active organic farming and supply hubs across India, Tanzania, Uganda, and East Africa, and expanding operations in West Africa.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'Can international buyers outside India and Africa purchase from Shreebhumija?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'Yes. While our farming hubs are in India and Africa, our organic commodities are sold across the world with no restriction on buying country.',
                    },
                  },
                ],
              },
            ],
          }),
        },
      ],
      link: [
        { rel: 'canonical', href: 'https://shreebhumija.com/' },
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
    smtpFrom: process.env.NUXT_SMTP_FROM || 'contact@shreebhumija.com',
    contactToEmail: process.env.NUXT_CONTACT_TO_EMAIL || 'contact@shreebhumija.com',
  },
})
