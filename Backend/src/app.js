import express from "express";
import cors from "cors";
import contactRoutes from "./Routes/contactRoutes.js";

const app = express();

// CORS Configuration
app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);

app.use(express.json());

app.use("/api", contactRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Backend running 🚀",
  });
});

export default app;
