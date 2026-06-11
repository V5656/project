import React, { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // page refresh avoid pannum

    alert(
      `Thanks ${name}! Your message is submitted 👍`
    );

    // clear form
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Contact Us</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <br />

        <div>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <br />

        <div>
          <textarea
            placeholder="Enter Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
        </div>

        <br />

        <button type="submit">
          Submit
        </button>
      </form>

      <hr />

      <p>📞 Phone: 9876543210</p>
      <p>📧 Email: sgcafe@gmail.com</p>
    </div>
  );
}

export default Contact;