<template>
  <div class="min-h-screen bg-gray-50">
    <HeroSlider />
    <Features />
    <SearchBar v-model="searchQuery" />
    <ProductGrid 
      :products="filteredProducts" 
      @select-product="selectedProduct = $event" 
    />
    <TeamSection />
    <ContactForm />
    
    <ProductModal 
      :product="selectedProduct"
      @close="selectedProduct = null"
      @add-to-cart="handleAddToCart"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import HeroSlider from '@/components/HeroSlider.vue';
import Features from '@/components/Features.vue';
import SearchBar from '@/components/SearchBar.vue';
import ProductGrid from '@/components/ProductGrid.vue';
import TeamSection from '@/components/TeamSection.vue';
import ContactForm from '@/components/ContactForm.vue';
import ProductModal from '@/components/ProductModal.vue';
import { products } from '@/data/products';
import { useRouter } from 'vue-router';

const router = useRouter();
const searchQuery = ref('');
const selectedProduct = ref(null);

const filteredProducts = computed(() => {
  if (!searchQuery.value) return products;
  
  return products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    product.flavor.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

const handleAddToCart = (product, size) => {
  const cartItem = {
    ...product,
    size,
    price: product.price[size],
    quantity: 1,
    cartId: Date.now()
  };
  
  // Get existing cart from localStorage
  const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');
  existingCart.push(cartItem);
  localStorage.setItem('cart', JSON.stringify(existingCart));
  
  selectedProduct.value = null;
  
  // Show success message
  alert('Product added to cart!');
};
</script>