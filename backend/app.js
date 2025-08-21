const fs = require("fs/promises");
const path = require("path");
const bodyParser = require("body-parser");
const express = require("express");

const app = express();

// __dirname gives us the folder of this file (app.js)
const mealsFile = path.join(__dirname, "data", "available-meals.json");
const ordersFile = path.join(__dirname, "data", "orders.json");

app.use(bodyParser.json());

// CORS headers
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  next();
});

// GET /meals
app.get("/meals", async (req, res) => {
  try {
    const meals = await fs.readFile(mealsFile, "utf8");
    res.json(JSON.parse(meals));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Could not read meals file." });
  }
});

// POST /orders
app.post("/orders", async (req, res) => {
  const orderData = req.body.order;

  if (
    !orderData ||
    !orderData.items ||
    orderData.items.length === 0
  ) {
    return res.status(400).json({ message: "Missing data." });
  }

  if (
    !orderData.customer.email ||
    !orderData.customer.email.includes("@") ||
    !orderData.customer.name ||
    orderData.customer.name.trim() === "" ||
    !orderData.customer.street ||
    orderData.customer.street.trim() === "" ||
    !orderData.customer["postal-code"] ||
    orderData.customer["postal-code"].trim() === "" ||
    !orderData.customer.city ||
    orderData.customer.city.trim() === ""
  ) {
    return res.status(400).json({
      message:
        "Missing data: Email, name, street, postal code or city is missing.",
    });
  }

  try {
    const newOrder = {
      ...orderData,
      id: (Math.random() * 1000).toString(),
    };

    let orders = [];
    try {
      const ordersContent = await fs.readFile(ordersFile, "utf8");
      orders = JSON.parse(ordersContent);
    } catch {
      // if file doesn't exist, start with empty array
      orders = [];
    }

    orders.push(newOrder);
    await fs.writeFile(ordersFile, JSON.stringify(orders, null, 2));

    res.status(201).json({ message: "Order created!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Could not save order." });
  }
});

// Handle OPTIONS & 404
app.use((req, res) => {
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  res.status(404).json({ message: "Not found" });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
