import "dotenv/config";
import express from "express";
import careerRoutes from "./routes/careerRoutes.js";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Career Research Assistant is running" });
});

app.use("/career", careerRoutes);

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

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => {
  console.log(`Career Research Assistant running on http://localhost:${PORT}`);
});
