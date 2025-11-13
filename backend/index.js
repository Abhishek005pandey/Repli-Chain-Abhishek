// backend/index.js

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// Default route (for testing)
app.get("/", (req, res) => {
  res.send("Backend running successfully 🚀");
});

// Import routes
const deploymentRoutes = require("./routes/deploymentRoutes");
app.use("/api/deployments", deploymentRoutes);

// Status check route
app.get("/api/status", (req, res) => {
  res.json({ status: "Running ✅", version: "1.1.0" });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
