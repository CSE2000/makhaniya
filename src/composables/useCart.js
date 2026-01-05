import { ref, computed } from 'vue';

const cart = ref([]);

export function useCart() {
  // Load cart from localStorage on initialization
  const loadCart = () => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      cart.value = JSON.parse(savedCart);
    }
  };

  // Save cart to localStorage
  const saveCart = () => {
    localStorage.setItem('cart', JSON.stringify(cart.value));
  };

  // Add item to cart
  const addToCart = (product, size) => {
    const cartItem = {
      ...product,
      size,
      price: product.price[size],
      quantity: 1,
      cartId: Date.now() + Math.random() // Unique ID
    };
    cart.value.push(cartItem);
    saveCart();
  };

  // Remove item from cart
  const removeFromCart = (cartId) => {
    cart.value = cart.value.filter(item => item.cartId !== cartId);
    saveCart();
  };

  // Update item quantity
  const updateQuantity = (cartId, quantity) => {
    const item = cart.value.find(item => item.cartId === cartId);
    if (item) {
      item.quantity = Math.max(1, quantity); // Minimum 1
      saveCart();
    }
  };

  // Clear entire cart
  const clearCart = () => {
    cart.value = [];
    localStorage.removeItem('cart');
  };

  // Get cart item count
  const itemCount = computed(() => {
    return cart.value.length;
  });

  // Get total quantity of all items
  const totalQuantity = computed(() => {
    return cart.value.reduce((sum, item) => sum + item.quantity, 0);
  });

  // Calculate subtotal
  const subtotal = computed(() => {
    return cart.value.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  });

  // Calculate delivery charge (free above ₹500)
  const deliveryCharge = computed(() => {
    return subtotal.value >= 500 ? 0 : 50;
  });

  // Calculate total price
  const totalPrice = computed(() => {
    return subtotal.value + deliveryCharge.value;
  });

  // Check if product is in cart
  const isInCart = (productId) => {
    return cart.value.some(item => item.id === productId);
  };

  // Get cart items by product ID
  const getCartItemsByProduct = (productId) => {
    return cart.value.filter(item => item.id === productId);
  };

  // Initialize cart on first use
  loadCart();

  return {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    loadCart,
    saveCart,
    itemCount,
    totalQuantity,
    subtotal,
    deliveryCharge,
    totalPrice,
    isInCart,
    getCartItemsByProduct
  };
}