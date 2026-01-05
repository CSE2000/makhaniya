<template>
  <section id="products" class="py-16 bg-white">
    <div class="max-w-7xl mx-auto px-4">
      <h2
        class="text-3xl md:text-4xl font-bold text-center mb-12"
        :style="{ color: brandColors.primary }"
      >
        Our Flavored Collection
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <ProductCard
          v-for="product in products"
          :key="product.id"
          :product="product"
          @select-product="$emit('select-product', $event)"
        />
      </div>
      <p v-if="products.length === 0" class="text-center text-gray-500 text-lg mt-8">
        No products found. Try different keywords.
      </p>
    </div>
  </section>
</template>

<script setup>
import ProductCard from './ProductCard.vue'

defineProps({
  products: {
    type: Array,
    required: true,
  },
})

defineEmits(['select-product'])

const brandColors = {
  primary: '#4A7C59',
}
</script>
