import React, { useState } from "react";

function Login() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  const handleLogin = () => {
    if (name && email) {
      setLoggedIn(true);
    } else {
      alert("Please enter Name and Email");
    }
  };

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "100px",
      }}
    >
      {!loggedIn ? (
        <>
          <h1>SG Cafe Login</h1>

          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ padding: "10px", margin: "10px" }}
          />

          <br />

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ padding: "10px", margin: "10px" }}
          />

          <br />

          <button
            onClick={handleLogin}
            style={{
              padding: "10px 20px",
              backgroundColor: "red",
              color: "white",
              border: "none",
              cursor: "pointer",
            }}
          >
            Login
          </button>
        </>
      ) : (
        <>
          <h1>Welcome {name} 🎉</h1>
          <p>Email: {email}</p>
          <h3>Successfully Logged In</h3>
        </>
      )}
    </div>
  );
}

export default Login;