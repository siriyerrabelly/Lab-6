// src/components/ProductList.jsx
import ProductCard from "./ProductCard";

const ProductList = ({ products }) => {
  return (
    <div className="product-list" style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;