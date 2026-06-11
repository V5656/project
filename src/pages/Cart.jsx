function Cart({ cart }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <div>
      <h1>My Cart</h1>

      {cart.map((item, index) => (
        <p key={index}>
          {item.name} - ₹{item.price}
        </p>
      ))}

      <h2>Total: ₹{total}</h2>

      <button>Place Order</button>
    </div>
  );
}

export default Cart;