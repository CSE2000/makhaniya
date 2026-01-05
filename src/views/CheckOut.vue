<template>
  <div class="min-h-screen bg-gray-50 py-12">
    <div class="max-w-6xl mx-auto px-4">
      <h1 class="text-3xl md:text-4xl font-bold mb-8" :style="{ color: brandColors.primary }">
        Checkout
      </h1>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Order Form -->
        <div class="lg:col-span-2">
          <div class="bg-white rounded-lg shadow-lg p-6">
            <h2 class="text-2xl font-bold mb-6">Delivery Information</h2>

            <div class="space-y-4">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                  <input
                    v-model="orderForm.firstName"
                    type="text"
                    required
                    class="w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                  <input
                    v-model="orderForm.lastName"
                    type="text"
                    required
                    class="w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                  />
                </div>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                <input
                  v-model="orderForm.email"
                  type="email"
                  required
                  class="w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                <input
                  v-model="orderForm.phone"
                  type="tel"
                  required
                  class="w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2"
                  >Complete Address *</label
                >
                <textarea
                  v-model="orderForm.address"
                  rows="3"
                  required
                  class="w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                />
              </div>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">City *</label>
                  <input
                    v-model="orderForm.city"
                    type="text"
                    required
                    class="w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">State *</label>
                  <input
                    v-model="orderForm.state"
                    type="text"
                    required
                    class="w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">PIN Code *</label>
                  <input
                    v-model="orderForm.pincode"
                    type="text"
                    required
                    class="w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                  />
                </div>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2"
                  >Order Notes (Optional)</label
                >
                <textarea
                  v-model="orderForm.notes"
                  rows="3"
                  placeholder="Any special instructions for delivery"
                  class="w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                />
              </div>
            </div>

            <div class="mt-6">
              <h3 class="text-xl font-bold mb-4">Payment Method</h3>
              <div class="space-y-3">
                <label
                  class="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition"
                  :class="{ 'border-green-500 bg-green-50': orderForm.paymentMethod === 'cod' }"
                >
                  <input
                    v-model="orderForm.paymentMethod"
                    type="radio"
                    value="cod"
                    class="w-5 h-5 text-green-600"
                  />
                  <span class="ml-3 font-medium">Cash on Delivery</span>
                </label>
                <label
                  class="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition"
                  :class="{ 'border-green-500 bg-green-50': orderForm.paymentMethod === 'online' }"
                >
                  <input
                    v-model="orderForm.paymentMethod"
                    type="radio"
                    value="online"
                    class="w-5 h-5 text-green-600"
                  />
                  <span class="ml-3 font-medium">Online Payment (UPI/Card)</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        <!-- Order Summary -->
        <div class="lg:col-span-1">
          <div class="bg-white rounded-lg shadow-lg p-6 sticky top-4">
            <h2 class="text-2xl font-bold mb-6">Order Summary</h2>

            <div class="space-y-4 mb-6">
              <div
                v-for="item in cart"
                :key="item.cartId"
                class="flex justify-between items-start pb-4 border-b"
              >
                <div class="flex-1">
                  <p class="font-semibold">{{ item.name }}</p>
                  <p class="text-sm text-gray-600">{{ item.size }} • Qty: {{ item.quantity }}</p>
                </div>
                <p class="font-bold text-green-700">₹{{ item.price }}</p>
              </div>
            </div>

            <div class="space-y-3 mb-6">
              <div class="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>₹{{ subtotal }}</span>
              </div>
              <div class="flex justify-between text-gray-600">
                <span>Delivery</span>
                <span>{{ deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}` }}</span>
              </div>
              <div class="flex justify-between text-xl font-bold pt-3 border-t">
                <span>Total</span>
                <span :style="{ color: brandColors.primary }">₹{{ total }}</span>
              </div>
            </div>

            <button
              @click="placeOrder"
              :disabled="!isFormValid"
              class="w-full py-3 rounded-lg text-white font-semibold text-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
              :style="{ backgroundColor: brandColors.primary }"
            >
              Place Order
            </button>

            <p class="text-xs text-center text-gray-500 mt-4">
              By placing this order, you agree to our terms and conditions
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const brandColors = {
  primary: '#4A7C59',
}

const cart = ref([])

const orderForm = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  pincode: '',
  notes: '',
  paymentMethod: 'cod',
})

const subtotal = computed(() => {
  return cart.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
})

const deliveryCharge = computed(() => {
  return subtotal.value >= 500 ? 0 : 50
})

const total = computed(() => {
  return subtotal.value + deliveryCharge.value
})

const isFormValid = computed(() => {
  return (
    orderForm.value.firstName &&
    orderForm.value.lastName &&
    orderForm.value.email &&
    orderForm.value.phone &&
    orderForm.value.address &&
    orderForm.value.city &&
    orderForm.value.state &&
    orderForm.value.pincode &&
    orderForm.value.paymentMethod &&
    cart.value.length > 0
  )
})

onMounted(() => {
  // Load cart from localStorage
  const savedCart = localStorage.getItem('cart')
  if (savedCart) {
    cart.value = JSON.parse(savedCart)
  }

  if (cart.value.length === 0) {
    alert('Your cart is empty!')
    router.push('/')
  }
})

const placeOrder = () => {
  if (!isFormValid.value) {
    alert('Please fill all required fields')
    return
  }

  const order = {
    orderId: 'ORD' + Date.now(),
    orderDate: new Date().toISOString(),
    customer: orderForm.value,
    items: cart.value,
    subtotal: subtotal.value,
    deliveryCharge: deliveryCharge.value,
    total: total.value,
    status: 'pending',
  }

  // Save order to localStorage (in real app, send to backend)
  const orders = JSON.parse(localStorage.getItem('orders') || '[]')
  orders.push(order)
  localStorage.setItem('orders', JSON.stringify(orders))

  // Clear cart
  localStorage.removeItem('cart')
  cart.value = []

  // Show success message
  alert(
    `Order placed successfully! Order ID: ${order.orderId}\n\nWe'll contact you shortly at ${orderForm.value.phone}`,
  )

  // Redirect to home
  router.push('/')
}
</script>
