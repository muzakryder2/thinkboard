import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import notesRouter from "./routes/noteRoutes.js";
import { connectDB } from "./config/db.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/notes", notesRouter);

const port = process.env.PORT || 5001;

app.listen(port, () => {
  console.log(`Server started on port: ${port}`);
  connectDB();
});
