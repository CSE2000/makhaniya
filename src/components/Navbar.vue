<template>
  <nav class="bg-white shadow-md sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <!-- Logo -->
        <div class="flex items-center space-x-2">
          <div class="text-2xl font-bold" :style="{ color: brandColors.primary }">
            MAKH<span :style="{ color: brandColors.secondary }">O</span>NIYA
          </div>
        </div>

        <!-- Desktop Menu -->
        <div class="hidden md:flex items-center space-x-8">
          <a href="#home" class="text-gray-700 hover:text-green-700 transition">Home</a>
          <a href="#products" class="text-gray-700 hover:text-green-700 transition">Products</a>
          <a href="#about" class="text-gray-700 hover:text-green-700 transition">About</a>
          <a href="#contact" class="text-gray-700 hover:text-green-700 transition">Contact</a>
          <button @click="$emit('toggle-cart')" class="relative hover:scale-110 transition">
            <ShoppingCart class="w-6 h-6 text-gray-700" />
            <span
              v-if="cartCount > 0"
              class="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center"
            >
              {{ cartCount }}
            </span>
          </button>
        </div>

        <!-- Mobile menu button -->
        <button class="md:hidden" @click="mobileMenuOpen = !mobileMenuOpen">
          <X v-if="mobileMenuOpen" class="w-6 h-6" />
          <Menu v-else class="w-6 h-6" />
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div v-if="mobileMenuOpen" class="md:hidden bg-white border-t">
      <div class="px-2 pt-2 pb-3 space-y-1">
        <a href="#home" class="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded">Home</a>
        <a href="#products" class="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded"
          >Products</a
        >
        <a href="#about" class="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded">About</a>
        <a href="#contact" class="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded"
          >Contact</a
        >
        <button
          @click="$emit('toggle-cart')"
          class="w-full text-left px-3 py-2 text-gray-700 hover:bg-gray-100 rounded flex items-center justify-between"
        >
          Cart
          <span
            v-if="cartCount > 0"
            class="bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center"
          >
            {{ cartCount }}
          </span>
        </button>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { ShoppingCart, Menu, X } from 'lucide-vue-next'

defineProps({
  cartCount: {
    type: Number,
    default: 0,
  },
})

defineEmits(['toggle-cart'])

const mobileMenuOpen = ref(false)

const brandColors = {
  primary: '#4A7C59',
  secondary: '#F5A623',
}
</script>