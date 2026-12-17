import express from "express";
import cors from "cors";
import { users, books } from "./data.js";
import {
  calculateSalePrice,
  validateBook,
  sortNewestFirst,
} from "./utils/books.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

function withSalePrice(book) {
  return {
    ...book,
    salePrice: calculateSalePrice(book.price, book.discountPercent),
  };
}

// Logged in users get a token. The frontend must send it back.
function requireLogin(req, res, next) {
  const header = req.headers.authorization;
  if (!header) {
    return res.status(401).json({ error: "Missing Authorization header" });
  }
  const token = header.replace("Bearer ", "");
  const username = token.replace("pageswap-token-", "");
  if (!users.some((u) => u.username === username)) {
    return res.status(401).json({ error: "Invalid token" });
  }
  req.username = username;
  next();
}

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

app.post("/api/login", (req, res) => {
  const { username, password } = req.body;
  const user = users.find(
    (u) => u.username === username && u.password === password,
  );
  if (!user) {
    return res.status(401).json({ error: "Wrong username or password" });
  }
  res.json({ token: `pageswap-token-${user.username}`, username });
});

app.get("/api/books", (req, res) => {
  res.json(sortNewestFirst(books).map(withSalePrice));
});

app.post("/api/books", requireLogin, (req, res) => {
  const problem = validateBook(req.body);
  if (problem) {
    return res.status(400).json({ error: problem });
  }
  const book = {
    id: books.length + 1,
    seller: req.username,
    title: req.body.title.trim(),
    author: req.body.author.trim(),
    price: Number(req.body.price),
    discountPercent: Number(req.body.discountPercent),
    createdAt: new Date().toISOString(),
  };
  books.push(book);
  res.status(201).json(withSalePrice(book));
});

app.listen(PORT, () => {
  console.log(`PageSwap API running on http://localhost:${PORT}`);
});
