import "dotenv/config";
import express from "express";
import expenseRoutes from "./routes/expenseRoutes.js";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Smart Expense Assistant is running" });
});

app.use("/expenses", expenseRoutes);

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

const PORT = process.env.PORT || 3005;
app.listen(PORT, () => {
  console.log(`Smart Expense Assistant running on http://localhost:${PORT}`);
});
