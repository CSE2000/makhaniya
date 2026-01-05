<template>
  <section id="contact" class="py-16 bg-white">
    <div class="max-w-3xl mx-auto px-4">
      <h2 class="text-3xl md:text-4xl font-bold text-center mb-4" 
          :style="{ color: brandColors.primary }">
        Get In Touch
      </h2>
      <p class="text-center text-gray-600 mb-12">
        Have questions? We'd love to hear from you!
      </p>
      
      <div v-if="submitted" class="bg-green-50 border-2 border-green-500 rounded-lg p-8 text-center">
        <Check class="w-16 h-16 mx-auto mb-4 text-green-500" />
        <h3 class="text-2xl font-bold text-green-700 mb-2">Thank You!</h3>
        <p class="text-gray-600">We've received your message and will get back to you soon.</p>
      </div>

      <div v-else class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input 
            v-model="form.name" 
            type="text" 
            placeholder="Your Name"
            class="w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition" 
          />
          <input 
            v-model="form.email" 
            type="email" 
            placeholder="Your Email"
            class="w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition" 
          />
        </div>
        <input 
          v-model="form.phone" 
          type="tel" 
          placeholder="Phone Number"
          class="w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition" 
        />
        <textarea 
          v-model="form.message" 
          placeholder="Your Message" 
          rows="5"
          class="w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition" 
        />
        <button 
          @click="submitForm"
          class="w-full py-3 rounded-lg text-white font-semibold text-lg hover:opacity-90 transition"
          :style="{ backgroundColor: brandColors.primary }">
          Send Message
        </button>
      </div>

      <div class="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="text-center p-6 bg-gray-50 rounded-lg">
          <Phone class="w-8 h-8 mx-auto mb-3" :style="{ color: brandColors.primary }" />
          <p class="font-semibold mb-1">Call Us</p>
          <p class="text-sm">6205696001</p>
          <p class="text-sm">9301191129</p>
          <p class="text-sm">6261301137</p>
        </div>
        <div class="text-center p-4 bg-gray-50 rounded-lg">
          <Mail class="w-8 h-8 mx-auto mb-3" :style="{ color: brandColors.primary }" />
          <p class="font-semibold mb-1">Email Us</p>
          <p class="text-sm break-all">makhaniyasnacks@gmail.com</p>
        </div>
        <div class="text-center p-6 bg-gray-50 rounded-lg">
          <MapPin class="w-8 h-8 mx-auto mb-3" :style="{ color: brandColors.primary }" />
          <p class="font-semibold mb-1">Visit Us</p>
          <p class="text-sm">Ara, Bihar</p>
          <p class="text-sm">India</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { Phone, Mail, MapPin, Check } from 'lucide-vue-next';

const brandColors = {
  primary: '#4A7C59'
};

const form = ref({
  name: '',
  email: '',
  phone: '',
  message: ''
});

const submitted = ref(false);

const submitForm = () => {
  submitted.value = true;
  setTimeout(() => {
    submitted.value = false;
    form.value = { name: '', email: '', phone: '', message: '' };
  }, 3000);
};
</script>