export interface NavLink {
  label: string
  href: string
}

export interface ValueStep {
  step: string
  title: string
  description: string
  meta: string
  icon: 'users' | 'clipboard-check' | 'truck'
}

export interface ValuePillar {
  title: string
  description: string
  icon: 'sprout' | 'shield-check' | 'handshake' | 'package-check'
}

export type ProductCategory =
  | 'All'
  | 'Organic Cotton'
  | 'Medicinal Herbs & Roots'
  | 'Spices & Seeds'
  | 'Forest Produce'

export interface OrganicProduct {
  id: string
  name: string
  category: Exclude<ProductCategory, 'All'>
  description: string
  packaging: string
  moq: string
  grade: string
  image: string
  featured?: boolean
}

export interface TradeLocation {
  id: 'india' | 'tanzania' | 'east-africa' | 'west-africa'
  name: string
  status: 'Active' | 'Expanding'
  role: string
  description: string
  x: number
  y: number
}

export const siteContent = {
  company: {
    name: 'Shreebhumija',
    shortName: 'Shreebhumija',
    tagline: 'Direct Organic B2B Supply',
    logoUrl: '/images/logo.png',
    address: 'Plot 14, Krishi Upaj Mandi Road, Wardha District, Maharashtra 442001, India',
    email: 'trade@shreebhumijafpo.in',
    phone: '+91 98230 41580',
    hours: 'Mon – Sat, 9:00 AM – 6:30 PM IST',
    registrationNote: 'Direct Farm-to-Marketplace Organic B2B Supply',
  },

  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'How We Work', href: '#value-chain' },
    { label: 'Products', href: '#products' },
    { label: 'Locations', href: '#presence' },
    { label: 'Contact', href: '#contact' },
  ] satisfies NavLink[],

  hero: {
    badges: [
      { label: 'Organic Cotton Specialist', tone: 'field' as const },
      { label: 'Farm-to-Marketplace', tone: 'neutral' as const },
      { label: 'Bulk B2B Export', tone: 'crimson' as const },
    ],
    headline: 'Dealing in Organic Cotton & Helping Farmers Reach Suitable Marketplaces',
    subheadline:
      'Shreebhumija empowers farmers to grow certified organic crops on-farm and connects them directly to commercial B2B marketplaces—supplying organic cotton, ashwagandha, khas khas, turmeric, forest produce, and psyllium across India, Tanzania, East Africa, and West Africa.',
    primaryCta: 'Explore Our Crops',
    secondaryCta: 'Request B2B Quote',
    captionLeft: 'On-farm agronomy support & direct marketplace linkage',
    captionRight: 'CERTIFIED ORGANIC B2B',
  },

  valueChain: {
    eyebrow: 'Empowering Farmers & Buyers',
    title: 'Helping Farmers Grow On-Farm & Find Suitable Marketplaces',
    subtitle:
      'We support growers from organic cultivation to commercial grading so every harvest reaches reliable domestic and export B2B buyers.',
    steps: [
      {
        step: 'STEP 01',
        title: 'On-Farm Organic Cultivation',
        description:
          'We work directly with member farmers to grow non-GMO organic cotton, ashwagandha, turmeric, khas khas, and psyllium using sustainable, chemical-free practices.',
        meta: 'Farmer agronomy support',
        icon: 'users',
      },
      {
        step: 'STEP 02',
        title: 'Quality Grading & Aggregation',
        description:
          'Harvested organic cotton bales, medicinal roots, spices, and forest produce are cleaned, moisture-tested, graded, and packed into export-ready bulk lots.',
        meta: 'Standardized B2B lots',
        icon: 'clipboard-check',
      },
      {
        step: 'STEP 03',
        title: 'Direct Marketplace Linkage',
        description:
          'We match farmers with suitable B2B marketplaces—connecting textile mills, herbal processors, spice wholesalers, and importers across India and Africa.',
        meta: 'India & Africa trade corridors',
        icon: 'truck',
      },
    ] satisfies ValueStep[],
  },

  whyUs: {
    eyebrow: 'Why Shreebhumija',
    title: 'Trusted B2B Partner for Organic Cotton & Specialty Crops',
    subtitle:
      'Combining farmer-led organic cultivation with transparent commercial procurement and global marketplace access.',
    pillars: [
      {
        title: 'Organic Cotton Leadership',
        description:
          'Direct procurement of non-GMO, long-staple organic cotton bales tailored for sustainable textile mills and global apparel supply chains.',
        icon: 'sprout',
      },
      {
        title: 'Farmer-to-Market Bridge',
        description:
          'We help farmers grow higher-quality organic yields on-farm and secure suitable, fair-price B2B marketplaces without middlemen.',
        icon: 'handshake',
      },
      {
        title: 'Traceable Purity',
        description:
          'Lot-wise quality checks for ashwagandha, turmeric, khas khas, psyllium husk, and wild forest produce to meet commercial buyer standards.',
        icon: 'shield-check',
      },
      {
        title: 'Cross-Border Bulk Supply',
        description:
          'Reliable multi-ton fulfillment serving India, Tanzania, East Africa, and expanding B2B corridors in West Africa.',
        icon: 'package-check',
      },
    ] satisfies ValuePillar[],
  },

  productsSection: {
    eyebrow: 'Core Organic Commodities',
    title: 'Our Organic Crops & Forest Produce',
    subtitle:
      'We specialize in organic cotton alongside select medicinal herbs, spices, seeds, and forest produce. Need additional organic crops? Contact us for custom sourcing.',
    categories: [
      'All',
      'Organic Cotton',
      'Medicinal Herbs & Roots',
      'Spices & Seeds',
      'Forest Produce',
    ] satisfies ProductCategory[],
    products: [
      {
        id: 'organic-cotton',
        name: 'Organic Cotton',
        category: 'Organic Cotton',
        description:
          'Non-GMO, sustainably grown organic raw cotton and ginned bales sourced directly from our FPO farmer clusters for textile spinning mills and exporters.',
        packaging: '170 kg pressed bales',
        moq: 'MOQ 10 bales',
        grade: 'Long-Staple Non-GMO',
        image: '/images/crops/organic-cotton.jpg',
        featured: true,
      },
      {
        id: 'ashwagandha',
        name: 'Ashwagandha',
        category: 'Medicinal Herbs & Roots',
        description:
          'Naturally cultivated organic Ashwagandha (Withania somnifera) dried roots and Nagori-grade lots for Ayurvedic, nutraceutical, and herbal extract buyers.',
        packaging: '25 kg / 50 kg PP sacks',
        moq: 'MOQ 500 kg',
        grade: 'High-Withanolide Root',
        image: '/images/crops/ashwagandha.jpg',
        featured: true,
      },
      {
        id: 'khas-khas',
        name: 'Khas Khas (Poppy Seeds)',
        category: 'Spices & Seeds',
        description:
          'Clean, nutty white Khas Khas (organic poppy seeds) machine-graded for food manufacturers, spice wholesalers, and culinary export markets.',
        packaging: '25 kg food-grade bags',
        moq: 'MOQ 500 kg',
        grade: '99% Machine Clean',
        image: '/images/crops/khas-khas.jpg',
      },
      {
        id: 'turmeric',
        name: 'Turmeric (Haldi)',
        category: 'Spices & Seeds',
        description:
          'High-curcumin organic turmeric fingers and polished rhizomes grown without synthetic inputs for spice processors, oleoresin extractors, and wholesalers.',
        packaging: '50 kg jute / PP sacks',
        moq: 'MOQ 1 MT',
        grade: 'High-Curcumin Grade',
        image: '/images/crops/turmeric.jpg',
        featured: true,
      },
      {
        id: 'forest-produce',
        name: 'Forest Produce',
        category: 'Forest Produce',
        description:
          'Ethically wild-harvested Non-Timber Forest Produce (NTFP) including wild amla, forest honey, mahua, and botanicals collected by tribal and rural communities.',
        packaging: 'Bulk drums & sacks',
        moq: 'MOQ 500 kg',
        grade: 'Wild-Harvested Natural',
        image: '/images/crops/forest-produce.jpg',
      },
      {
        id: 'psyllium',
        name: 'Psyllium (Isabgol)',
        category: 'Medicinal Herbs & Roots',
        description:
          'Pure organic Psyllium (Plantago ovata) seeds and high-swelling husk graded for pharmaceutical, dietary fiber, and wellness product manufacturers.',
        packaging: '25 kg / 50 kg kraft bags',
        moq: 'MOQ 1 MT',
        grade: '95%–99% Pure Husk',
        image: '/images/crops/psyllium.jpg',
      },
    ] satisfies OrganicProduct[],
    moreCropsCta: {
      title: 'Looking for More Organic Crops or Custom Bulk Lots?',
      description:
        'Beyond our core commodities, our farmer network cultivates additional seasonal organic crops. Contact our trade desk for custom sourcing, harvest calendars, and bulk pricing.',
      buttonLabel: 'Contact Us for More Crops',
    },
  },

  presence: {
    eyebrow: 'Global Trade Footprint',
    title: 'Available Across India & East Africa, Expanding to West Africa',
    subtitle:
      'From our farm-gate aggregation hubs in India to established trade corridors in Tanzania and East Africa, we are scaling direct organic B2B supply into West Africa.',
    locations: [
      {
        id: 'india',
        name: 'India',
        status: 'Active',
        role: 'Origin & Aggregation Hub',
        description:
          'Primary FPO farmer collectives, grading facilities, and export-ready warehousing.',
        x: 565,
        y: 138,
      },
      {
        id: 'tanzania',
        name: 'Tanzania',
        status: 'Active',
        role: 'Active Trade Market',
        description:
          'Direct B2B commodity supply and regional wholesale distribution partnerships.',
        x: 342,
        y: 256,
      },
      {
        id: 'east-africa',
        name: 'East Africa',
        status: 'Active',
        role: 'Regional Distribution',
        description:
          'Established cross-border supply chains for organic pulses, grains, and agri-commodities.',
        x: 356,
        y: 205,
      },
      {
        id: 'west-africa',
        name: 'West Africa',
        status: 'Expanding',
        role: 'Expanding Corridor',
        description:
          'Actively onboarding new commercial buyers, port-linked distributors, and bulk partners.',
        x: 158,
        y: 188,
      },
    ] satisfies TradeLocation[],
  },

  contact: {
    eyebrow: 'Bulk Procurement Desk',
    title: 'Request a Commercial B2B Quote',
    subtitle:
      'Share your target commodity, volume, and delivery destination. Our FPO trade desk responds with current harvest availability and proforma pricing within 24 business hours.',
  },
}
