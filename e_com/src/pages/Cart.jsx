import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart, removeFromCart } = useContext(CartContext);

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  if (cart.length === 0) return <h2>Cart is empty</h2>;

  return (
    <div className="page">
      <h2>Total Items: {cart.length}</h2>
      <h2>Total Price: ₹ {totalPrice.toFixed(2)}</h2>

      {cart.map(item => (
        <div key={item.id} className="cart-item">
          <img src={item.image} alt={item.title} />
          <div>
            <p>{item.title}</p>
            <p>₹ {item.price}</p>
          </div>

          <button
            style={{ background: "#e0315a" }}
            onClick={() => removeFromCart(item.id)}
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
};

export default Cart;