import express, { Request, Response } from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import mongoose from "mongoose";
import dotenv from "dotenv";


import authRoutes from "./routes/auth.routes";
import studentRoutes from "./routes/student.routes";
import noteRoutes from "./routes/note.routes";


import { errorHandler } from "./middlewares/error.middleware";

dotenv.config();



const app = express();


app.use(helmet());
app.use(
  cors({
    origin: true,
    credentials: true,
  })
);
app.use(cors());
app.use(express.json());
app.use(cookieParser());
// app.use(xss());
app.use(
  rateLimit({
    windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 60000, 
    max: Number(process.env.RATE_LIMIT_MAX) || 100, 
  })
);


app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/notes", noteRoutes);


app.get("/health", (req: Request, res: Response) => res.json({ ok: true }));


app.use(errorHandler);


export const connectDb = async () => {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    console.error("❌ MONGO_URI is not defined in .env");
    process.exit(1);
  }
  try {
    await mongoose.connect(mongoUri);
    console.log("✅ MongoDB connected successfully");
  } catch (err) {
    console.error("❌ Error connecting to MongoDB", err);
    process.exit(1);
  }
};

// -------------------- Start Server --------------------
const PORT = process.env.PORT || 4000;

const startServer = async () => {
  try {
    await connectDb();
    app.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("❌ Failed to start server", err);
    process.exit(1);
  }
};

startServer();

export default app;
