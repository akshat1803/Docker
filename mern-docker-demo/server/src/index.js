import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import taskRoutes from "./routes/tasks.js";

const app = express();
app.use(cors());
app.use(express.json());

// IMPORTANT: in Docker the host is the service name "mongo", not localhost.
// The localhost fallback lets the same code run outside Docker too.
const MONGO_URI =
  process.env.MONGO_URI || "mongodb://localhost:27017/merndemo";
const PORT = process.env.PORT || 5000;

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/tasks", taskRoutes);

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected:", MONGO_URI);
    app.listen(PORT, () => console.log(`API listening on ${PORT}`));
  })
  .catch((err) => {
    console.error("DB connection error:", err.message);
    process.exit(1);
  });
