const express = require("express");
const postRoutes = require("./routes/postRoutes");

const app = express();
const PORT = 5000;

// Middleware to read JSON data
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Blog REST API"
  });
});

// Blog post routes
app.use("/posts", postRoutes);

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found"
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});