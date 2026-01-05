<template>
  <template v-if="show">
    <div class="fixed inset-0 bg-black/50 z-40" @click="$emit('close')" />
    <div
      class="fixed right-0 top-0 h-full w-full sm:w-96 bg-white shadow-2xl z-50 p-6 overflow-y-auto"
    >
      <div class="flex justify-between items-center mb-6">
        <h3 class="text-2xl font-bold" :style="{ color: brandColors.primary }">Your Cart</h3>
        <button @click="$emit('close')" class="hover:bg-gray-100 p-2 rounded">
          <X />
        </button>
      </div>

      <div v-if="cart.length === 0" class="text-center py-12">
        <ShoppingCart class="w-16 h-16 mx-auto mb-4 text-gray-300" />
        <p class="text-gray-500 text-lg">Your cart is empty</p>
        <p class="text-gray-400 text-sm mt-2">Add some delicious makhana to get started!</p>
      </div>

      <template v-else>
        <div class="space-y-4 mb-6">
          <div
            v-for="item in cart"
            :key="item.cartId"
            class="flex justify-between items-start border-b pb-4"
          >
            <div class="flex-1">
              <p class="font-semibold">{{ item.name }}</p>
              <p class="text-sm text-gray-600">{{ item.flavor }} • {{ item.size }}</p>
              <p class="text-green-700 font-bold mt-1">₹{{ item.price }}</p>
            </div>
            <button
              @click="$emit('remove-item', item.cartId)"
              class="text-red-500 hover:bg-red-50 p-1 rounded transition"
            >
              <X class="w-5 h-5" />
            </button>
          </div>
        </div>

        <div class="border-t pt-4 space-y-4">
          <div class="flex justify-between items-center">
            <span class="text-lg font-semibold">Subtotal:</span>
            <span class="text-2xl font-bold" :style="{ color: brandColors.primary }">
              ₹{{ totalPrice }}
            </span>
          </div>
          <button
            @click="$emit('checkout')"
            class="w-full py-3 rounded-lg text-white font-semibold text-lg hover:opacity-90 transition"
            :style="{ backgroundColor: brandColors.primary }"
          >
            Proceed to Checkout
          </button>
          <p class="text-xs text-center text-gray-500">Free delivery on orders above ₹500</p>
        </div>
      </template>
    </div>
  </template>
</template>

<script setup>
import { computed } from 'vue'
import { X, ShoppingCart } from 'lucide-vue-next'

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  cart: {
    type: Array,
    required: true,
  },
})

defineEmits(['close', 'remove-item', 'checkout'])

const brandColors = {
  primary: '#4A7C59',
}

const totalPrice = computed(() => {
  return props.cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
})
</script>
