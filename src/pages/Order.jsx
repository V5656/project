import { useState } from "react";

function Order({ cart, removeItem, clearCart }) {
  const [ordered, setOrdered] = useState(false);
  const [orderHistory, setOrderHistory] = useState([]);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleOrder = () => {
    if (cart.length === 0) return;

    // Save ordered items
    setOrderHistory([...orderHistory, ...cart]);

    setOrdered(true);

    // Clear cart
    clearCart();

    setTimeout(() => {
      setOrdered(false);
    }, 3000);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Your Orders 🛒</h1>

      {ordered && (
        <div style={{ color: "green", marginBottom: "10px" }}>
          🎉 Order Placed Successfully!
        </div>
      )}

      <h2>Cart Items</h2>

      {cart.length === 0 ? (
        <h3>No items in cart</h3>
      ) : (
        cart.map((item) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "10px",
              borderBottom: "1px solid #ddd",
              padding: "10px",
            }}
          >
            <div>
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
            </div>

            <button
              onClick={() => removeItem(item.id)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "5px 10px",
              }}
            >
              Remove
            </button>
          </div>
        ))
      )}

      <hr />

      <h2>Total: ₹{total}</h2>

      <button
        onClick={handleOrder}
        disabled={cart.length === 0}
        style={{
          background: cart.length === 0 ? "gray" : "green",
          color: "white",
          padding: "10px",
          border: "none",
          marginTop: "10px",
          cursor: cart.length === 0 ? "not-allowed" : "pointer",
        }}
      >
        Order Now
      </button>

      {/* Order History */}
      <hr />
      <h2>Order History 📦</h2>

      {orderHistory.length === 0 ? (
        <p>No orders placed yet.</p>
      ) : (
        orderHistory.map((item, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ddd",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Order;
// import { Link } from "react-router-dom";
// {cart.length === 0 ? (
//   <div
//     style={{
//       textAlign: "center",
//       padding: "50px",
//       background: "#fff",
//       borderRadius: "10px",
//       marginTop: "20px",
//     }}
//   >
//     <h2>🛒 Your Cart is Empty</h2>
//     <p>Add delicious food from the menu</p>

//     <Link to="/menu">
//       <button
//         style={{
//           background: "#e23744",
//           color: "white",
//           border: "none",
//           padding: "10px 20px",
//           borderRadius: "5px",
//           cursor: "pointer",
//         }}
//       >
//         Browse Menu
//       </button>
//     </Link>
//   </div>
// ) : (
//   cart.map((item) => (
//     // உங்கள் item code
//   ))
// )}
// import { Link } from "react-router-dom";
// {cart.length === 0 ? (
//   <div
//     style={{
//       textAlign: "center",
//       padding: "50px",
//     }}
//   >
//     <h2>🛒 Your Cart is Empty</h2>
//     <p>Add delicious food from the menu</p>

//     <Link to="/menu">
//       <button
//         style={{
//           background: "#e23744",
//           color: "white",
//           border: "none",
//           padding: "10px 20px",
//           borderRadius: "5px",
//         }}
//       >
//         Browse Menu
//       </button>
//     </Link>
//   </div>
// ) : (
//   cart.map((item) => (
//     <div
//       key={item.id}
//       style={{
//         display: "flex",
//         justifyContent: "space-between",
//         marginBottom: "10px",
//         borderBottom: "1px solid #ddd",
//         padding: "10px",
//       }}
//     >
//       <div>
//         <h3>{item.name}</h3>
//         <p>₹{item.price}</p>
//       </div>

//       <button
//         onClick={() => removeItem(item.id)}
//         style={{
//           background: "red",
//           color: "white",
//           border: "none",
//           padding: "8px 12px",
//         }}
//       >
//         Remove
//       </button>
//     </div>
//   ))
// )}