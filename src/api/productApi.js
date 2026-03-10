// src/api/productApi.js
let cache = null;
let lastFetchTime = null;

export const fetchProducts = async () => {
  const now = Date.now();
  const cacheDuration = 5 * 60 * 1000; // 5 minutes

  if (cache && lastFetchTime && now - lastFetchTime < cacheDuration) {
    console.log("Serving products from cache");
    return Promise.resolve(cache);
  }

  try {
    console.log("Fetching products from API");
    const response = await fetch("https://dummyjson.com/products");
    if (!response.ok) throw new Error("Failed to fetch products");
    const data = await response.json();

    // Update cache & timestamp
    cache = data.products;
    lastFetchTime = Date.now();

    return cache;
  } catch (error) {
    throw error;
  }
};