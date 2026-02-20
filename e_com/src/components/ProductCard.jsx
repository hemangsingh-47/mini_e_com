const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="card">
      <img src={product.image} alt={product.title} />
      <h4>{product.title.slice(0, 30)}...</h4>
      <p>₹ {product.price}</p>
      <p>{product.category}</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
};

export default ProductCard;