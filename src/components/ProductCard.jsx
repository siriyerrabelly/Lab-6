/// src/components/ProductCard.jsx
const ProductCard = ({ product }) => {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "10px",
        width: "200px"
      }}
    >
      <img src={product.thumbnail} alt={product.title} style={{ width: "100%", borderRadius: "4px" }} />
      <h3>{product.title}</h3>
      <p>${product.price}</p>
      <p>{product.category}</p>
    </div>
  );
};

export default ProductCard;