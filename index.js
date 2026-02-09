import express from "express";
import { pool } from "./db.js";

const app = express();
const PORT = 5000;

app.use(express.json());

// ==========================
// USERS ROUTES
// ==========================

// GET users
app.get("/users", async (req, res) => {
    const [rows] = await pool.query("SELECT * FROM users");
    res.json(rows);
});

// POST users
app.post("/users", async (req, res) => {
  const { email, first_name, last_name, password } = req.body;
  await pool.query(
    "INSERT INTO users (email, first_name, last_name, password) VALUES (?, ?, ?, ?)",
    [email, first_name, last_name, password]
  );
  res.json({ message: "User added" });
});

// PATCH users
app.patch("/users/:id", async (req, res) => {
  const { email, first_name, last_name, password } = req.body;
  await pool.query(
    "UPDATE users SET email = ?, first_name = ?, last_name = ?, password = ? WHERE id = ?",
    [email, first_name, last_name, password, req.params.id]
  );
  res.json({ message: "User updated" });
});

// DELETE users
app.delete("/users/:id", async (req, res) => {
    await pool.query("DELETE FROM users WHERE id = ?", [req.params.id]);
    res.json({ message: "User deleted" });
});

// =========================
// PRODUCTS
// =========================

// GET
app.get("/products", async (req, res) => {
    const [rows] = await pool.query("SELECT * FROM products");
    res.json(rows);
});

// POST
app.post("/products", async (req, res) => {
    const p = req.body;
    await pool.query(
        "INSERT INTO products VALUES (?, ?, ?, ?,)",
        [p.product_code, p.product_name, p.product_price, p.product_quantity]
    );
    res.json({ message: "Product added" });
});

// PATCH
app.patch("/products/:code", async (req, res) => {
    const p = req.body;
    await pool.query(
        "UPDATE products SET product_name=?, product_price=?, product_quantity=? WHERE product_code=?",
        [p.product_name, p.product_price, p.product_quantity, req.params.code]
    );
    res.json({ message: "Product updated" });
});

// DELETE
app.delete("/products/:code", async (req, res) => {
    await pool.query(
        "DELETE FROM products WHERE product_code = ?",
        [req.params.code]
    );
    res.json({ message: "Product deleted" });
});

// ==================
// SERVER
// ==================

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
