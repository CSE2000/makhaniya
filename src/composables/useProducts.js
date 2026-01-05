import { ref, computed } from 'vue';
import { products as productData } from '@/data/products';

export function useProducts() {
  const products = ref(productData);
  const searchQuery = ref('');
  const selectedCategory = ref('all');
  const sortBy = ref('default'); 

  // Filter products by search query
  const filteredProducts = computed(() => {
    let filtered = products.value;

    // Filter by search query
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.flavor.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
      );
    }

    // Filter by category
    if (selectedCategory.value !== 'all') {
      filtered = filtered.filter(product => 
        product.category.toLowerCase() === selectedCategory.value.toLowerCase()
      );
    }

    // Sort products
    if (sortBy.value === 'price-low') {
      filtered = [...filtered].sort((a, b) => a.price['100g'] - b.price['100g']);
    } else if (sortBy.value === 'price-high') {
      filtered = [...filtered].sort((a, b) => b.price['100g'] - a.price['100g']);
    } else if (sortBy.value === 'rating') {
      filtered = [...filtered].sort((a, b) => b.rating - a.rating);
    }

    return filtered;
  });

  // Get product by ID
  const getProductById = (id) => {
    return products.value.find(product => product.id === parseInt(id));
  };

  // Get products by category
  const getProductsByCategory = (category) => {
    return products.value.filter(product => 
      product.category.toLowerCase() === category.toLowerCase()
    );
  };

  // Get products by flavor
  const getProductsByFlavor = (flavor) => {
    return products.value.filter(product => 
      product.flavor.toLowerCase() === flavor.toLowerCase()
    );
  };

  // Get all unique categories
  const categories = computed(() => {
    const cats = [...new Set(products.value.map(p => p.category))];
    return ['all', ...cats];
  });

  // Get all unique flavors
  const flavors = computed(() => {
    return [...new Set(products.value.map(p => p.flavor))];
  });

  // Get in-stock products
  const inStockProducts = computed(() => {
    return products.value.filter(p => p.inStock);
  });

  // Get featured products (highest rated)
  const featuredProducts = computed(() => {
    return [...products.value]
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 3);
  });

  // Get best sellers (can be based on rating for now)
  const bestSellers = computed(() => {
    return [...products.value]
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 4);
  });

  // Search products
  const searchProducts = (query) => {
    searchQuery.value = query;
  };

  // Set category filter
  const setCategory = (category) => {
    selectedCategory.value = category;
  };

  // Set sort order
  const setSortBy = (sort) => {
    sortBy.value = sort;
  };

  // Reset all filters
  const resetFilters = () => {
    searchQuery.value = '';
    selectedCategory.value = 'all';
    sortBy.value = 'default';
  };

  return {
    products,
    searchQuery,
    selectedCategory,
    sortBy,
    filteredProducts,
    getProductById,
    getProductsByCategory,
    getProductsByFlavor,
    categories,
    flavors,
    inStockProducts,
    featuredProducts,
    bestSellers,
    searchProducts,
    setCategory,
    setSortBy,
    resetFilters
  };
}