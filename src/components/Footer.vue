<template>
  <footer class="text-white" :style="{ backgroundColor: brandColors.primary }">
    <div class="max-w-7xl mx-auto px-4 py-12">

      <!-- Top Grid -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">

        <!-- Brand / Logo -->
        <div>
          <div class="flex items-center space-x-2 mb-3">
            <div class="text-2xl font-bold tracking-wide">
              MAKH<span :style="{ color: brandColors.secondary }">O</span>NIYA
            </div>
          </div>

          <p class="text-sm opacity-90 leading-relaxed">
            Healthy Indian snacks made from premium Makhana.
            Light, nutritious, and full of flavor.
          </p>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="text-lg font-semibold mb-3">Quick Links</h3>
          <ul class="space-y-2 text-sm opacity-90">
            <li
              v-for="link in quickLinks"
              :key="link.name"
            >
              <a
                :href="link.href"
                class="hover:opacity-100 transition"
              >
                {{ link.name }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Products -->
        <div>
          <h3 class="text-lg font-semibold mb-3">Our Products</h3>
          <ul class="space-y-2 text-sm opacity-90">
            <li
              v-for="product in products"
              :key="product"
            >
              {{ product }}
            </li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h3 class="text-lg font-semibold mb-3">Contact Us</h3>
          <ul class="space-y-2 text-sm opacity-90">
            <li>Email: support@makhoniya.com</li>
            <li>Phone: +91 9XXXXXXXXX</li>
            <li>Location: India</li>
          </ul>

          <!-- Social Links -->
          <div class="flex gap-4 mt-4 text-sm opacity-90">
            <a
              v-for="social in socials"
              :key="social.name"
              :href="social.href"
              target="_blank"
              class="hover:opacity-100 transition"
            >
              {{ social.name }}
            </a>
          </div>
        </div>

      </div>

      <!-- Bottom Bar -->
      <div class="border-t border-white/20 mt-10 pt-6 text-sm opacity-90 flex flex-col md:flex-row justify-between">
        <span>© 2026 Makhoniya. All rights reserved.</span>
        <span>Made with ❤️ in India</span>
      </div>

    </div>
  </footer>
</template>

<script setup>
const brandColors = {
  primary: '#4A7C59',
  secondary: '#F2C94C',
}

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'Shop', href: '/#products' },
  { name: 'About Us', href: '/#about' },
  { name: 'Contact', href: '/#contact' },
]

const products = [
  'Classic Makhana',
  'Peri Peri Makhana',
  'Cheese Makhana',
  'Roasted Makhana',
]

const socials = [
  { name: 'Instagram', href: 'https://instagram.com' },
  { name: 'Facebook', href: 'https://facebook.com' },
  { name: 'Twitter', href: 'https://twitter.com' },
]
</script>
