import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";

import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Order from "./pages/Order";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  // 🛒 CART STATE (IMPORTANT)
  const [cart, setCart] = useState([]);

  // ➕ ADD TO CART
  const addToCart = (item) => {
    setCart([...cart, item]);
  };
   const removeItem = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
  };
 

  const clearCart = () => {
    setCart([]);
  };

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/menu"
          element={<Menu addToCart={addToCart} />}
        />

        <Route
          path="/order"
          element={<Order cart={cart} />}
            
        
              cart={cart}
              removeItem={removeItem}
              clearCart={clearCart}
            
          />
        

        

        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;