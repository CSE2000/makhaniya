<template>
  <section class="py-8 bg-gray-50">
    <div class="max-w-3xl mx-auto px-4">
      <div class="relative">
        <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          :value="modelValue"
          @input="$emit('update:modelValue', $event.target.value)"
          type="text"
          placeholder="Search flavors (Peri Peri, Cheese, Pudina, etc.)..."
          class="w-full pl-10 pr-4 py-3 rounded-lg border-2 focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { Search } from 'lucide-vue-next'

defineProps({
  modelValue: {
    type: String,
    default: '',
  },
})

defineEmits(['update:modelValue'])
</script>
