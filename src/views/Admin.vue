<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Admin Header -->
    <div class="bg-white shadow-md">
      <div class="max-w-7xl mx-auto px-4 py-4">
        <div class="flex justify-between items-center">
          <h1 class="text-2xl font-bold" :style="{ color: brandColors.primary }">
            Makhoniya Admin Dashboard
          </h1>
          <button
            @click="logout"
            class="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </div>

    <!-- Login Screen -->
    <div v-if="!isLoggedIn" class="flex items-center justify-center min-h-[calc(100vh-80px)]">
      <div class="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
        <h2 class="text-2xl font-bold mb-6 text-center" :style="{ color: brandColors.primary }">
          Admin Login
        </h2>
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Username</label>
            <input
              v-model="loginForm.username"
              type="text"
              class="w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input
              v-model="loginForm.password"
              type="password"
              class="w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <button
            @click="login"
            class="w-full py-3 rounded-lg text-white font-semibold text-lg hover:opacity-90 transition"
            :style="{ backgroundColor: brandColors.primary }"
          >
            Login
          </button>
          <p class="text-xs text-center text-gray-500">
            Demo: Username: admin | Password: admin123
          </p>
        </div>
      </div>
    </div>

    <!-- Admin Dashboard -->
    <div v-else class="max-w-7xl mx-auto px-4 py-8">
      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div class="bg-white rounded-lg shadow-lg p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-600 text-sm">Total Orders</p>
              <p class="text-3xl font-bold" :style="{ color: brandColors.primary }">
                {{ orders.length }}
              </p>
            </div>
            <Package class="w-12 h-12 text-gray-400" />
          </div>
        </div>
        <div class="bg-white rounded-lg shadow-lg p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-600 text-sm">Pending Orders</p>
              <p class="text-3xl font-bold text-yellow-600">{{ pendingOrders }}</p>
            </div>
            <Clock class="w-12 h-12 text-gray-400" />
          </div>
        </div>
        <div class="bg-white rounded-lg shadow-lg p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-600 text-sm">Completed Orders</p>
              <p class="text-3xl font-bold text-green-600">{{ completedOrders }}</p>
            </div>
            <CheckCircle class="w-12 h-12 text-gray-400" />
          </div>
        </div>
        <div class="bg-white rounded-lg shadow-lg p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-600 text-sm">Total Revenue</p>
              <p class="text-3xl font-bold" :style="{ color: brandColors.secondary }">
                ₹{{ totalRevenue }}
              </p>
            </div>
            <DollarSign class="w-12 h-12 text-gray-400" />
          </div>
        </div>
      </div>

      <!-- Orders Table -->
      <div class="bg-white rounded-lg shadow-lg overflow-hidden">
        <div class="p-6 border-b">
          <h2 class="text-2xl font-bold">All Orders</h2>
        </div>

        <div v-if="orders.length === 0" class="p-12 text-center text-gray-500">
          <Package class="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p class="text-lg">No orders yet</p>
        </div>

        <div v-else class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Order ID
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Customer
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Phone
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Items
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Total
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Status
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Date
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="order in orders" :key="order.orderId" class="hover:bg-gray-50">
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">{{ order.orderId }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm">
                  {{ order.customer.firstName }} {{ order.customer.lastName }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm">{{ order.customer.phone }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm">{{ order.items.length }} items</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-bold">₹{{ order.total }}</td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <select
                    v-model="order.status"
                    @change="updateOrderStatus(order)"
                    class="px-3 py-1 rounded-full text-sm font-medium border-2"
                    :class="{
                      'bg-yellow-100 text-yellow-800 border-yellow-300': order.status === 'pending',
                      'bg-blue-100 text-blue-800 border-blue-300': order.status === 'processing',
                      'bg-purple-100 text-purple-800 border-purple-300': order.status === 'shipped',
                      'bg-green-100 text-green-800 border-green-300': order.status === 'delivered',
                      'bg-red-100 text-red-800 border-red-300': order.status === 'cancelled',
                    }"
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm">
                  {{ formatDate(order.orderDate) }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm">
                  <button
                    @click="viewOrderDetails(order)"
                    class="text-blue-600 hover:text-blue-800 font-medium mr-3"
                  >
                    View
                  </button>
                  <button
                    @click="deleteOrder(order.orderId)"
                    class="text-red-600 hover:text-red-800 font-medium"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Order Details Modal -->
    <div
      v-if="selectedOrder"
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      @click="selectedOrder = null"
    >
      <div
        class="bg-white rounded-lg max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto"
        @click.stop
      >
        <div class="flex justify-between items-start mb-6">
          <div>
            <h3 class="text-2xl font-bold">Order Details</h3>
            <p class="text-gray-600">{{ selectedOrder.orderId }}</p>
          </div>
          <button @click="selectedOrder = null" class="text-gray-500 hover:text-gray-700">
            <X class="w-6 h-6" />
          </button>
        </div>

        <div class="space-y-6">
          <!-- Customer Info -->
          <div>
            <h4 class="font-bold mb-3">Customer Information</h4>
            <div class="bg-gray-50 p-4 rounded-lg space-y-2">
              <p>
                <span class="font-medium">Name:</span> {{ selectedOrder.customer.firstName }}
                {{ selectedOrder.customer.lastName }}
              </p>
              <p><span class="font-medium">Email:</span> {{ selectedOrder.customer.email }}</p>
              <p><span class="font-medium">Phone:</span> {{ selectedOrder.customer.phone }}</p>
              <p><span class="font-medium">Address:</span> {{ selectedOrder.customer.address }}</p>
              <p>
                <span class="font-medium">City:</span> {{ selectedOrder.customer.city }},
                {{ selectedOrder.customer.state }} - {{ selectedOrder.customer.pincode }}
              </p>
              <p v-if="selectedOrder.customer.notes">
                <span class="font-medium">Notes:</span> {{ selectedOrder.customer.notes }}
              </p>
            </div>
          </div>

          <!-- Order Items -->
          <div>
            <h4 class="font-bold mb-3">Order Items</h4>
            <div class="space-y-3">
              <div
                v-for="item in selectedOrder.items"
                :key="item.cartId"
                class="flex justify-between items-center bg-gray-50 p-4 rounded-lg"
              >
                <div>
                  <p class="font-semibold">{{ item.name }}</p>
                  <p class="text-sm text-gray-600">
                    {{ item.flavor }} • {{ item.size }} • Qty: {{ item.quantity }}
                  </p>
                </div>
                <p class="font-bold">₹{{ item.price }}</p>
              </div>
            </div>
          </div>

          <!-- Order Summary -->
          <div class="border-t pt-4">
            <div class="space-y-2">
              <div class="flex justify-between">
                <span>Subtotal:</span>
                <span>₹{{ selectedOrder.subtotal }}</span>
              </div>
              <div class="flex justify-between">
                <span>Delivery:</span>
                <span>₹{{ selectedOrder.deliveryCharge }}</span>
              </div>
              <div class="flex justify-between text-xl font-bold pt-2 border-t">
                <span>Total:</span>
                <span :style="{ color: brandColors.primary }">₹{{ selectedOrder.total }}</span>
              </div>
            </div>
          </div>

          <!-- Payment Method -->
          <div>
            <p>
              <span class="font-medium">Payment Method:</span>
              {{
                selectedOrder.customer.paymentMethod === 'cod'
                  ? 'Cash on Delivery'
                  : 'Online Payment'
              }}
            </p>
            <p>
              <span class="font-medium">Order Date:</span> {{ formatDate(selectedOrder.orderDate) }}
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
import { Package, Clock, CheckCircle, DollarSign, X } from 'lucide-vue-next'

const router = useRouter()

const brandColors = {
  primary: '#4A7C59',
  secondary: '#F5A623',
}

const isLoggedIn = ref(false)
const loginForm = ref({
  username: '',
  password: '',
})

const orders = ref([])
const selectedOrder = ref(null)

const pendingOrders = computed(() => {
  return orders.value.filter((o) => o.status === 'pending').length
})

const completedOrders = computed(() => {
  return orders.value.filter((o) => o.status === 'delivered').length
})

const totalRevenue = computed(() => {
  return orders.value.reduce((sum, order) => sum + order.total, 0)
})

onMounted(() => {
  // Check if already logged in
  const adminAuth = localStorage.getItem('adminAuth')
  if (adminAuth) {
    isLoggedIn.value = true
    loadOrders()
  }
})

const login = () => {
  // Simple authentication (in real app, use backend)
  if (loginForm.value.username === 'admin' && loginForm.value.password === 'admin123') {
    isLoggedIn.value = true
    localStorage.setItem('adminAuth', 'true')
    loadOrders()
  } else {
    alert('Invalid credentials! Try: admin / admin123')
  }
}

const logout = () => {
  isLoggedIn.value = false
  localStorage.removeItem('adminAuth')
  loginForm.value = { username: '', password: '' }
}

const loadOrders = () => {
  const savedOrders = localStorage.getItem('orders')
  if (savedOrders) {
    orders.value = JSON.parse(savedOrders)
  }
}

const updateOrderStatus = (order) => {
  localStorage.setItem('orders', JSON.stringify(orders.value))
  alert(`Order ${order.orderId} status updated to: ${order.status}`)
}

const viewOrderDetails = (order) => {
  selectedOrder.value = order
}

const deleteOrder = (orderId) => {
  if (confirm('Are you sure you want to delete this order?')) {
    orders.value = orders.value.filter((o) => o.orderId !== orderId)
    localStorage.setItem('orders', JSON.stringify(orders.value))
    alert('Order deleted successfully!')
  }
}

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
</script>
