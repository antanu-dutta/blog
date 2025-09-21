import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectDb } from "./config/db.js";
import blogRoute from "./routes/blog.route.js";
import authRoute from "./routes/auth.route.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// db connection

connectDb();

// middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// api
app.use("/api/v1/blog", blogRoute);
app.use("/api/v1/auth", authRoute);

app.listen(PORT, () =>
  console.log(`server is running on port http://localhost:${PORT}`)
);
