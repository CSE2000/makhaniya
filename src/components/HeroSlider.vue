<template>
  <section id="home" class="relative h-96 overflow-hidden">
    <div
      class="absolute inset-0 flex transition-transform duration-500 ease-in-out"
      :style="{ transform: `translateX(-${currentSlide * 100}%)` }"
    >
      <div
        v-for="(slide, index) in slides"
        :key="index"
        class="min-w-full h-full flex items-center justify-center text-white"
        :style="{
          background: `linear-gradient(135deg, ${brandColors.primary} 0%, ${brandColors.secondary} 100%)`,
        }"
      >
        <div class="text-center px-4">
          <h1 class="text-4xl md:text-6xl font-bold mb-4 animate-fade-in">{{ slide.title }}</h1>
          <p class="text-xl md:text-2xl animate-fade-in">{{ slide.subtitle }}</p>
        </div>
      </div>
    </div>

    <button
      @click="prevSlide"
      class="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full transition"
    >
      <ChevronLeft class="w-6 h-6" />
    </button>
    <button
      @click="nextSlide"
      class="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full transition"
    >
      <ChevronRight class="w-6 h-6" />
    </button>

    <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
      <button
        v-for="(_, i) in slides"
        :key="i"
        @click="currentSlide = i"
        :class="[
          'w-3 h-3 rounded-full transition',
          i === currentSlide ? 'bg-white' : 'bg-white/50',
        ]"
      />
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { heroSlides } from '@/data/heroSlides'

const slides = heroSlides
const currentSlide = ref(0)
let slideInterval

const brandColors = {
  primary: '#4A7C59',
  secondary: '#F5A623',
}

const prevSlide = () => {
  currentSlide.value = (currentSlide.value - 1 + slides.length) % slides.length
}

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % slides.length
}

onMounted(() => {
  slideInterval = setInterval(() => {
    currentSlide.value = (currentSlide.value + 1) % slides.length
  }, 5000)
})

onUnmounted(() => {
  if (slideInterval) clearInterval(slideInterval)
})
</script>
