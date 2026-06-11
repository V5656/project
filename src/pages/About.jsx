import React from "react";

function About() {
  return (
    <div style={styles.container}>
      {/* HERO SECTION */}
      <div style={styles.hero}>
        <h1>About SG Cafe 🍽️</h1>
        <p>
          Delivering delicious food, fresh taste, and happy moments.
        </p>
      </div>

      {/* STORY SECTION */}
      <div style={styles.section}>
        <h2>Our Story</h2>
        <p>
          SG Cafe started with a simple idea — serve tasty food at affordable
          prices. Inspired by platforms like Zomato, we focus on fast service,
          quality ingredients, and customer happiness.
        </p>
      </div>

      {/* MISSION */}
      <div style={styles.section}>
        <h2>Our Mission</h2>
        <p>
          To become the most loved local cafe by providing fresh food,
          quick delivery, and a great dining experience.
        </p>
      </div>

      {/* WHY US */}
      <div style={styles.grid}>
        <div style={styles.card}>
          <h3>🍔 Fresh Food</h3>
          <p>Cooked fresh every day with quality ingredients.</p>
        </div>

        <div style={styles.card}>
          <h3>⚡ Fast Service</h3>
          <p>Quick order processing and delivery experience.</p>
        </div>

        <div style={styles.card}>
          <h3>💰 Affordable</h3>
          <p>Best taste at budget-friendly prices.</p>
        </div>
      </div>

      {/* FOOTER NOTE */}
      <div style={styles.footer}>
        <h3>SG Cafe - Taste that brings happiness ❤️</h3>
      </div>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial",
    padding: "20px",
    textAlign: "center",
  },
  hero: {
    backgroundColor: "#ff4d2d",
    color: "white",
    padding: "40px",
    borderRadius: "10px",
  },
  section: {
    marginTop: "30px",
  },
  grid: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "30px",
    flexWrap: "wrap",
  },
  card: {
    width: "200px",
    padding: "15px",
    border: "1px solid #ddd",
    borderRadius: "10px",
  },
  footer: {
    marginTop: "40px",
    padding: "20px",
    backgroundColor: "#f5f5f5",
  },
};

export default About;