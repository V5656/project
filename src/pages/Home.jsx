import React, { useState } from "react";

function Home() {
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  const [loginData, setLoginData] = useState({
    name: "",
    password: ""
  });

  const [search, setSearch] = useState("");

  const foods = [
    "Idly",
    "Dosa",
    "Chicken Biryani",
    "Mutton Curry",
    "Juice",
    "Burger",
    "Pizza",
    "Samosa"
  ];

  const filteredFoods = foods.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  const handleLogin = () => {
    alert(`Welcome ${loginData.name} 🎉`);
    setShowLogin(false);
  };

  return (
    <div>

      {/* NAVBAR */}
      <div style={styles.nav}>
        <h2 style={{ color: "white" }}>SG Cafe</h2>

        {/* SEARCH */}
        <input
          placeholder="Search food..."
          style={styles.search}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div>
          <button style={styles.btn} onClick={() => setShowLogin(true)}>
            Login
          </button>

          <button style={styles.btn} onClick={() => setShowSignup(true)}>
            Signup
          </button>
        </div>
      </div>

      {/* HERO */}
      <div style={styles.hero}>
        <h1>Delicious Food, Delivered To You 🍕</h1>
        <p>Order veg, non-veg, juices & snacks instantly</p>
      </div>

      {/* SEARCH RESULT */}
      <div style={{ padding: "20px" }}>
        <h2>Search Results:</h2>

        {filteredFoods.map((food, index) => (
          <p key={index}>🍽️ {food}</p>
        ))}
      </div>
      {/* OFFER BANNER */}
<div style={styles.offerBanner}>
  <h2>🔥 FLAT 50% OFF on First Order</h2>
  <p>Use code: FIRST50</p>
  <button style={styles.offerBtn}>Order Now</button>
</div>

      {/* LOGIN POPUP */}
      {showLogin && (
        <div style={styles.popup}>
          <h2>Login</h2>

          <input
            placeholder="Name"
            value={loginData.name}
            onChange={(e) =>
              setLoginData({ ...loginData, name: e.target.value })
            }
          />

          <br /><br />

          <input
            type="password"
            placeholder="Password"
            value={loginData.password}
            onChange={(e) =>
              setLoginData({ ...loginData, password: e.target.value })
            }
          />

          <br /><br />

          <button onClick={handleLogin}>Submit</button>
          <button onClick={() => setShowLogin(false)}>Close</button>
        </div>
      )}

      {/* SIGNUP POPUP */}
      {showSignup && (
        <div style={styles.popup}>
          <h2>Signup</h2>

          <input placeholder="Name" />
          <br /><br />
          <input placeholder="Email" />
          <br /><br />
          <input type="password" placeholder="Password" />

          <br /><br />

          <button onClick={() => alert("Account Created 🎉")}>
            Create
          </button>

          <button onClick={() => setShowSignup(false)}>Close</button>
        </div>
      )}

    </div>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "red",
    padding: "10px",
  },

  search: {
    padding: "8px",
    width: "200px",
  },

  btn: {
    marginLeft: "10px",
    padding: "8px",
    cursor: "pointer",
  },

  hero: {
    textAlign: "center",
    padding: "40px",
    background: "#fff3f3",
  },

  popup: {
    position: "fixed",
    top: "20%",
    left: "40%",
    background: "white",
    padding: "20px",
    border: "1px solid black",
  },
};

export default Home;