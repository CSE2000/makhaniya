<template>
  <div class="min-h-screen bg-gray-50">
    <Navbar v-if="showNavbar" :cart-count="cartCount" @toggle-cart="showCart = !showCart" />

    <router-view />

    <Footer v-if="showFooter" />

    <CartSidebar
      v-if="showNavbar"
      :show="showCart"
      :cart="cart"
      @close="showCart = false"
      @remove-item="removeFromCart"
      @checkout="handleCheckout"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
import CartSidebar from './components/CartSidebar.vue'
import './assets/styles/main.css'

const router = useRouter()
const route = useRoute()

const cart = ref([])
const showCart = ref(false)

// Hide navbar and footer on admin page
const showNavbar = computed(() => route.path !== '/admin')
const showFooter = computed(() => route.path !== '/admin')

const cartCount = computed(() => cart.value.length)

onMounted(() => {
  loadCart()

  // Listen for cart updates
  window.addEventListener('storage', loadCart)
})

const loadCart = () => {
  const savedCart = localStorage.getItem('cart')
  if (savedCart) {
    cart.value = JSON.parse(savedCart)
  }
}

const removeFromCart = (cartId) => {
  cart.value = cart.value.filter((item) => item.cartId !== cartId)
  localStorage.setItem('cart', JSON.stringify(cart.value))
}

const handleCheckout = () => {
  if (cart.value.length === 0) {
    alert('Your cart is empty!')
    return
  }
  showCart.value = false
  router.push('/checkout')
}

// Watch for route changes to close cart
watch(
  () => route.path,
  () => {
    showCart.value = false
  },
)
</script>
