<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import ProductCard from '~/components/products/ProductCard.vue'
import BaseButton from '~/components/ui/BaseButton.vue'
import BaseSection from '~/components/ui/BaseSection.vue'
import SectionHeading from '~/components/ui/SectionHeading.vue'
import { type ProductCategory, siteContent } from '~/data/siteContent'

const emit = defineEmits<{
  enquireProduct: [productLabel: string]
}>()

const activeCategory = ref<ProductCategory>('All')

const filteredProducts = computed(() => {
  if (activeCategory.value === 'All') {
    return siteContent.productsSection.products
  }
  return siteContent.productsSection.products.filter(
    (item) => item.category === activeCategory.value
  )
})

function handleEnquire(productLabel: string) {
  emit('enquireProduct', productLabel)
  if (typeof document !== 'undefined') {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<template>
  <BaseSection id="products" tone="cream">
    <SectionHeading
      :eyebrow="siteContent.productsSection.eyebrow"
      :title="siteContent.productsSection.title"
      :subtitle="siteContent.productsSection.subtitle"
    />

    <!-- Category Filter Tabs -->
    <div
      class="mb-8 flex flex-wrap items-center gap-2.5"
      role="tablist"
      aria-label="Filter organic products by category"
    >
      <button
        v-for="category in siteContent.productsSection.categories"
        :key="category"
        type="button"
        role="tab"
        :aria-selected="activeCategory === category"
        :class="[
          'rounded-full px-4 py-2 text-xs font-semibold transition-all duration-150 sm:text-sm',
          activeCategory === category
            ? 'bg-forest-green text-white shadow-warm-sm'
            : 'border border-outline-variant bg-surface-card text-ink-muted hover:border-forest-green hover:text-forest-green',
        ]"
        @click="activeCategory = category"
      >
        {{ category }}
      </button>
    </div>

    <!-- Product Grid -->
    <TransitionGroup
      name="product-grid"
      tag="div"
      class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      <ProductCard
        v-for="product in filteredProducts"
        :key="product.id"
        :product="product"
        @enquire="handleEnquire"
      />
    </TransitionGroup>

    <!-- More Crops CTA Banner -->
    <div
      class="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-outline-variant bg-surface-card p-6 shadow-warm-sm sm:flex-row sm:items-center sm:p-8"
    >
      <div class="max-w-2xl">
        <h3 class="font-serif text-xl font-semibold text-forest-green">
          {{ siteContent.productsSection.moreCropsCta.title }}
        </h3>
        <p class="mt-1.5 text-sm leading-relaxed text-ink-muted">
          {{ siteContent.productsSection.moreCropsCta.description }}
        </p>
      </div>
      <BaseButton
        size="lg"
        class="shrink-0"
        @click="handleEnquire('Other Organic Crops / Custom Commodity Enquiry')"
      >
        {{ siteContent.productsSection.moreCropsCta.buttonLabel }}
        <ArrowRight class="h-4 w-4" />
      </BaseButton>
    </div>
  </BaseSection>
</template>
