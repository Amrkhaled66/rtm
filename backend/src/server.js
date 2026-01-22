import dotenv from "dotenv";
import http from "http";
import app from "./app.js";
import connectDB from "#src/config/connectDB.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);
const startServer = async () => {
  try {
    await connectDB();

    server.listen(PORT);
  } catch (error) {
    console.error("❌ Failed to start server:", error.message);
  }
};

startServer();