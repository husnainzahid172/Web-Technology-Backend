// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();



// const authRoutes = require("./routes/auth");
// const productRoutes = require("./routes/Products");  // Filename is Products.js
// const analyticsRoutes = require("./routes/Analytics");
// const profileRoutes = require("./routes/Profile");
// const taskRoutes = require("./routes/tasks");
// const inventoryRoutes = require("./routes/inventory");
// const rentalRoutes = require("./routes/rentals");



// console.log("productRoutes:", productRoutes);

// const app = express();
// app.use(cors());
// app.use(express.json());

// app.use("/api/auth", authRoutes);
// app.use("/api/products", productRoutes);

// app.use("/api/inventory", inventoryRoutes);
// app.use("/api/rentals", rentalRoutes);
// app.use("/api/profile", profileRoutes);
// app.use("/api/tasks", taskRoutes);
// app.use("/api/analytics", analyticsRoutes);


// console.log({
//   authRoutes,
//   productRoutes,
//   analyticsRoutes,
//   profileRoutes,
//   taskRoutes,
//   inventoryRoutes,
//   rentalRoutes
// });

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`Backend running on port ${PORT}`);
// });
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("/routes/auth");
const productRoutes = require("/routes/Products");
const analyticsRoutes = require("/routes/Analytics");
const profileRoutes = require("/routes/Profile");
const taskRoutes = require("/routes/tasks");
const inventoryRoutes = require("/routes/inventory");
const rentalRoutes = require("/routes/rentals");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/inventory", inventoryRoutes);
app.use("/api/rentals", rentalRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/analytics", analyticsRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});