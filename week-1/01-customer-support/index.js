import "dotenv/config";
import express from "express";
import supportRoutes from "./routes/supportRoutes.js";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Customer Support Assistant is running" });
});

app.use("/support", supportRoutes);

// unknown routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// broken JSON body or any other error
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Request body must be valid JSON" });
  }
  console.error("Server error:", err.message);
  res.status(500).json({ error: "Something went wrong" });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Customer Support Assistant running on http://localhost:${PORT}`);
});
