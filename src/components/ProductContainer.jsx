// src/components/ProductContainer.jsx
import { useState, useEffect, useRef } from "react";
import { fetchProducts } from "../api/productApi";
import ProductList from "./ProductList";
import Skeleton from "./Skeleton";

const ProductContainer = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Ref to prevent stale state updates
  const latestRequest = useRef(0);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const requestId = Date.now();
      latestRequest.current = requestId;

      try {
        const data = await fetchProducts();
        // Prevent stale state update
        if (latestRequest.current === requestId) {
          setProducts(data);
          setError(null);
        }
      } catch (err) {
        if (latestRequest.current === requestId) {
          setError(err.message);
        }
      } finally {
        if (latestRequest.current === requestId) setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <Skeleton count={10} />;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return <ProductList products={products} />;
};

export default ProductContainer;