<template>
  <div
    v-if="product"
    class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
    @click="$emit('close')"
  >
    <div class="bg-white rounded-lg max-w-md w-full p-6" @click.stop>
      <div class="flex justify-between items-start mb-4">
        <div>
          <h3 class="text-xl font-bold">{{ product.name }}</h3>
          <p class="text-sm text-gray-600">Select your pack size</p>
        </div>
        <button @click="$emit('close')" class="hover:bg-gray-100 p-1 rounded">
          <X />
        </button>
      </div>
      <div class="space-y-3">
        <button
          v-for="[size, price] in Object.entries(product.price)"
          :key="size"
          @click="$emit('add-to-cart', product, size)"
          class="w-full flex justify-between items-center p-4 border-2 rounded-lg hover:border-green-500 hover:bg-green-50 transition group"
        >
          <span class="font-semibold text-lg">{{ size }}</span>
          <div class="flex items-center space-x-2">
            <span class="text-green-700 font-bold text-lg">₹{{ price }}</span>
            <ShoppingCart class="w-5 h-5 text-gray-400 group-hover:text-green-600 transition" />
          </div>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { X, ShoppingCart } from 'lucide-vue-next'

defineProps({
  product: {
    type: Object,
    default: null,
  },
})

defineEmits(['close', 'add-to-cart'])
</script>
