<template>
  <div
    class="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all"
  >
    <div
      class="h-48 flex items-center justify-center"
      :style="{ background: `linear-gradient(135deg, ${brandColors.cream} 0%, #fff 100%)` }"
    >
      <Package class="w-24 h-24" :style="{ color: brandColors.primary }" />
    </div>
    <div class="p-6">
      <div class="flex items-center justify-between mb-2">
        <h3 class="text-xl font-bold">{{ product.name }}</h3>
        <div class="flex items-center">
          <Star class="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span class="ml-1 text-sm font-semibold">{{ product.rating }}</span>
        </div>
      </div>
      <p class="text-gray-600 text-sm mb-4">{{ product.description }}</p>
      <div class="flex items-center justify-between text-sm text-gray-500 mb-4">
        <span>Starting from</span>
        <span class="text-lg font-bold" :style="{ color: brandColors.secondary }">
          ₹{{ product.price['100g'] }}
        </span>
      </div>
      <button
        @click="$emit('select-product', product)"
        class="w-full py-2 rounded-lg text-white font-semibold hover:opacity-90 transition"
        :style="{ backgroundColor: brandColors.primary }"
      >
        Select Pack Size
      </button>
    </div>
  </div>
</template>

<script setup>
import { Package, Star } from 'lucide-vue-next'

defineProps({
  product: {
    type: Object,
    required: true,
  },
})

defineEmits(['select-product'])

const brandColors = {
  primary: '#4A7C59',
  secondary: '#F5A623',
  cream: '#F5F0E8',
}
</script>
