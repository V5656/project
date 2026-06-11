import React, { useState } from "react";


// 🍽️ VEG

import veg1 from"../assets/veg1.jpeg";

import veg2 from "../assets/veg2.jpeg";

import veg3 from "../assets/veg3.jpeg";
import veg4 from "../assets/veg4.jpg";
import veg5 from "../assets/veg5.jpg";
import veg6 from "../assets/veg6.jpg";
import veg7 from "../assets/veg7.jpg";
import veg8 from "../assets/veg8.png";
import veg9 from "../assets/veg9.jpeg";
import veg10 from "../assets/veg10.jpeg";




// 🍗 NON VEG

import nonveg1 from "../assets/nonveg1.jpeg";
import nonveg2 from "../assets/nonveg2.jpeg";
import nonveg3 from "../assets/nonveg3.jpeg";
// import nonveg4 from "../assets/nonveg4.jpeg";
import nonveg5 from "../assets/nonveg5.jpeg";
import nonveg6 from "../assets/nonveg6.jpeg";
import nonveg7 from "../assets/nonveg7.jpeg";
import nonveg8 from "../assets/nonveg8.jpeg";
import nonveg9 from "../assets/nonveg9.jpeg";


// 🥤 JUICE
import juice1 from "../assets/juice1.jpeg";
import juice2 from "../assets/juice2.jpeg";
import juice3 from "../assets/juice3.jpeg";
import juice4 from "../assets/juice4.jpeg";
import juice5 from "../assets/juice5.jpeg";
import juice6 from "../assets/juice6.jpeg";
import juice7 from "../assets/juice7.jpeg";
import juice8 from "../assets/juice8.jpeg";
import juice9 from "../assets/juice9.jpeg";


// 🍟 SNACKS

import snacks1 from "../assets/snacks1.jpeg";
import snacks2 from "../assets/snacks2.jpeg";
import snacks3 from "../assets/snacks3.jpeg";
import snacks4 from "../assets/snacks4.jpeg";
import snacks5 from "../assets/snacks5.jpeg";
import snacks6 from "../assets/snacks6.jpeg";
import snacks7 from "../assets/snacks7.jpeg";
import snacks8 from "../assets/snacks8.jpeg";
import snacks9 from "../assets/snacks9.jpeg";
import snacks10 from "../assets/snacks10.jpeg";


function Menu({ addToCart }) {
  const [filter, setFilter] = useState("ALL");



  // 🍽️ CLEAN FOOD LIST
  const foods = [
    // VEG
    { id: 1, name: "Idly", type: "VEG", category: "VEG", price: 40, image: veg1 },
    { id: 2, name: "Dosa", type: "VEG", category: "VEG", price: 60, image: veg2 },
    { id: 3, name: "Pongal", type: "VEG", category: "VEG", price: 50, image: veg3 },
    { id: 4, name: "Chapathi", type: "VEG", category: "VEG", price: 60,image:veg4},
    { id: 5, name: "Veg briyani", type: "VEG", category: "VEG", price: 90,image:veg5},
    { id: 6, name: "Panner masala", type: "VEG", category: "VEG", price: 80,image:veg6},
    { id: 7, name: "Veg Meals", type: "VEG", category: "VEG", price: 60,image:veg7},
    { id: 8, name: "Curd Rice", type: "VEG", category: "VEG", price: 50,image:veg8},
    { id: 9, name: "Poori Masala", type: "VEG", category: "VEG", price: 70,image:veg9},
    { id: 10, name: "Gobi 65", type: "VEG", category: "VEG", price: 80,image:veg10},
    
                
                

    // NON VEG
  { id: 11, name: "Chicken Briyani", type: "NONVEG", category: "NONVEG", price: 180, image: nonveg1 },
{ id: 12, name: "Mutton Curry", type: "NONVEG", category: "NONVEG", price: 250, image: nonveg2 },
{ id: 13, name: "Fish Fry", type: "NONVEG", category: "NONVEG", price: 220, image: nonveg3 },

{ id: 15, name: "Prawn", type: "NONVEG", category: "NONVEG", price: 180, image: nonveg5 },
{ id: 16, name: "EGG Curry", type: "NONVEG", category: "NONVEG", price: 280, image: nonveg6 },
{ id: 17, name: "Grill", type: "NONVEG", category: "NONVEG", price: 120, image: nonveg7 },
{ id: 18, name: "Mutton Briyani", type: "NONVEG", category: "NONVEG", price: 250, image: nonveg8 },
{ id: 19, name: "Chicken 65", type: "NONVEG", category: "NONVEG", price: 300, image: nonveg9 },

    // JUICE
  { id: 20, name: "Orange Juice", type: "JUICE", category: "JUICE", price: 50, image: juice1 },
{ id: 21, name: "Apple Juice", type: "JUICE", category: "JUICE", price: 60, image: juice2 },
{ id: 22, name: "Mango Juice", type: "JUICE", category: "JUICE", price: 70, image: juice3 },
{ id: 23, name: "Watermelon Juice", type: "JUICE", category: "JUICE", price: 50, image: juice4 },
{ id: 24, name: "Pineapple Juice", type: "JUICE", category: "JUICE", price: 60, image: juice5 },
{ id: 25, name: "Grape Juice", type: "JUICE", category: "JUICE", price: 60, image: juice6 },
{ id: 26, name: "Lemon Juice", type: "JUICE", category: "JUICE", price: 40, image: juice7 },
{ id: 27, name: "Mosambi Juice", type: "JUICE", category: "JUICE", price: 50, image: juice8 },
{ id: 28, name: "Mixed Fruit Juice", type: "JUICE", category: "JUICE", price: 80, image: juice9 },
    // SNACKS
// 🍟 SNACKS
{ id: 29, name: "Samosa", type: "SNACKS", category: "SNACKS", price: 20, image: snacks1 },
{ id: 30, name: "Bajji", type: "SNACKS", category: "SNACKS", price: 25, image: snacks2 },
{ id: 31, name: "Panni puri", type: "SNACKS", category: "SNACKS", price: 70, image: snacks3 },
{ id: 32, name: "Kalam", type: "SNACKS", category: "SNACKS", price: 30, image: snacks4 },
{ id: 33, name: "Pizza Slice", type: "SNACKS", category: "SNACKS", price: 20, image: snacks5 },
{ id: 34, name: "Burger", type: "SNACKS", category: "SNACKS", price: 20, image: snacks6 },
{ id: 35, name: "Chicken Rolls", type: "SNACKS", category: "SNACKS", price: 60, image: snacks7 },
{ id: 36, name: "French fries", type: "SNACKS", category: "SNACKS", price: 50, image: snacks8 },
{ id: 37, name: "Pizza", type: "SNACKS", category: "SNACKS", price: 80, image: snacks9 },
{ id: 38, name: "Cutlet", type: "SNACKS", category: "SNACKS", price: 100, image: snacks10 }];





  const filteredFoods =
    filter === "ALL"
      ? foods
      : foods.filter((item) => item.category === filter);

  return (
    <div style={{ padding: "20px" }}>
      <h1>SG Cafe Menu 🍽️</h1>

      {/* FILTER BUTTONS */}
      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setFilter("ALL")}>All</button>
        <button onClick={() => setFilter("VEG")}>Veg</button>
        <button onClick={() => setFilter("NONVEG")}>Non Veg</button>
        <button onClick={() => setFilter("JUICE")}>Juice</button>
        <button onClick={() => setFilter("SNACKS")}>Snacks</button>
      </div>

      {/* FOOD CARDS */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {filteredFoods.map((item) => (
          <div
            key={item.id}
            style={{
              width: "250px",
              border: "1px solid #ddd",
              borderRadius: "10px",
              overflow: "hidden",
              textAlign: "center"
            }}
          >
            <img
              src={item.image}
              alt={item.name}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "cover"
              }}
            />

            <h3>{item.name}</h3>
            <p>₹{item.price}</p>

            <button onClick={() => addToCart(item)}>
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu ;