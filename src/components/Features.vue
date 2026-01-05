<template>
  <section class="py-12 bg-white">
    <div class="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
      <div
        v-for="(feature, i) in features"
        :key="i"
        class="text-center p-4 hover:scale-105 transition"
      >
        <div
          class="inline-block p-3 rounded-full mb-2"
          :style="{ backgroundColor: brandColors.cream, color: brandColors.primary }"
        >
          <component :is="feature.icon" />
        </div>
        <p class="text-sm font-medium">{{ feature.text }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Award, Leaf, Star, Heart, Package, MapPin } from 'lucide-vue-next'

const brandColors = {
  primary: '#4A7C59',
  cream: '#F5F0E8',
}

const features = [
  { icon: Award, text: 'High Protein' },
  { icon: Leaf, text: 'Low Calorie' },
  { icon: Star, text: 'Gluten Free' },
  { icon: Heart, text: 'No Preservatives' },
  { icon: Package, text: 'Vegan' },
  { icon: MapPin, text: 'Made in India' },
]
</script>
