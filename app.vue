<script setup lang="ts">
import { ref } from 'vue'
import AppFooter from '~/components/sections/AppFooter.vue'
import AppHeader from '~/components/sections/AppHeader.vue'
import ContactSection from '~/components/sections/ContactSection.vue'
import FaqSection from '~/components/sections/FaqSection.vue'
import HeroSection from '~/components/sections/HeroSection.vue'
import PresenceSection from '~/components/sections/PresenceSection.vue'
import ProductsSection from '~/components/sections/ProductsSection.vue'
import ValueChainSection from '~/components/sections/ValueChainSection.vue'
import WhyChooseSection from '~/components/sections/WhyChooseSection.vue'

const selectedProduct = ref<string>('')
const selectedLocation = ref<string>('')

function handleEnquireProduct(productLabel: string) {
  selectedProduct.value = productLabel
}

function handleEnquireRegion(regionName: string) {
  selectedLocation.value = regionName
}
</script>

<template>
  <div class="flex min-h-screen flex-col overflow-x-hidden bg-surface text-ink">
    <AppHeader />
    <main class="flex-1">
      <HeroSection />
      <ValueChainSection />
      <WhyChooseSection />
      <ProductsSection @enquire-product="handleEnquireProduct" />
      <PresenceSection @enquire-region="handleEnquireRegion" />
      <FaqSection />
      <ContactSection
        :selected-product="selectedProduct"
        :selected-location="selectedLocation"
      />
    </main>
    <AppFooter />
  </div>
</template>
