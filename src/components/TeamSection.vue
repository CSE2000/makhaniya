<template>
  <section id="about" class="py-16" :style="{ backgroundColor: brandColors.cream }">
    <div class="max-w-7xl mx-auto px-4">
      <h2
        class="text-3xl md:text-4xl font-bold text-center mb-4"
        :style="{ color: brandColors.primary }"
      >
        Meet Our Team
      </h2>
      <p class="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
        Passionate individuals dedicated to bringing you the finest quality makhana snacks
      </p>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div
          v-for="(member, i) in teamMembers"
          :key="i"
          class="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition"
        >
          <div
            class="w-32 h-32 mx-auto mb-4 rounded-full flex items-center justify-center"
            :style="{ backgroundColor: brandColors.cream }"
          >
            <User class="w-16 h-16" :style="{ color: brandColors.primary }" />
          </div>
          <h3 class="text-xl font-bold mb-2">{{ member.name }}</h3>
          <p class="text-gray-600">{{ member.role }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { User } from 'lucide-vue-next'
import { teamMembers } from '@/data/teamMembers'

const brandColors = {
  primary: '#4A7C59',
  cream: '#F5F0E8',
}
</script>
