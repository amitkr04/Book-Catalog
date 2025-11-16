import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import bookRoutes from "./routes/bookRoutes.js";
import errorHandler from "./middleware/errorHandler.js";
import cors from "cors";

dotenv.config(); // Load environment variables
const app = express();
app.use(cors()); //Allow request

//Connect to MongoDB
connectDB();

const PORT = process.env.PORT;

// Middleware
app.use(express.json());

//Route
app.use("/api/users", authRoutes);
app.use("/api/books", bookRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Hello World!" });
});

// Error Handler
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
