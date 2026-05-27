import "dotenv/config";
import express from "express";
import cors from "cors";
import notesRouter from "./routes/noteRoutes.js";
import rateLimiter from "./middleware/rateLimiter.js";
import { connectDB } from "./config/db.js";

const app = express();

app.use(express.json());
app.use(cors());
app.use(rateLimiter);

app.use("/api/notes", notesRouter);

const port = process.env.PORT || 5001;

app.listen(port, () => {
  console.log(`Server started on port: ${port}`);
  connectDB();
});
