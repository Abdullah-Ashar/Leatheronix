const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

// Config
const connectDB = require("./config/db");

dotenv.config();

// Database Connection
connectDB();

const app = express();


// =====================
// Middleware
// =====================

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://127.0.0.1:3000"
    ],
    credentials: true
  })
);

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true
  })
);


// =====================
// Test Route
// =====================

app.get("/", (req, res) => {
  res.send("ShopNest Backend is working!");
});


// =====================
// API Routes
// =====================

// Authentication Routes
app.use(
  "/api/auth",
  require("./routes/authRoutes")
);


// Product Routes
app.use(
  "/api/products",
  require("./routes/productRoutes")
);


// Order Routes
app.use(
  "/api/orders",
  require("./routes/orderRoutes")
);


// Payment Routes
app.use(
  "/api/payment",
  require("./routes/paymentRoutes")
);


// Analytics Routes
app.use(
  "/api/analytics",
  require("./routes/analyticsRoutes")
);


// =====================
// Server
// =====================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});