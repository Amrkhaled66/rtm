import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";

import routes from "#src/routes/index.js";

dotenv.config();

const app = express();
const API_VERSION = "/api";

import swaggerUi from "swagger-ui-express";
import swaggerSpec from "#src/docs/swagger.js";

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

/* ---------------- GLOBAL MIDDLEWARE ---------------- */
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,

  })
);

app.use(express.json());
app.use(morgan("dev"));

/* ---------------- ROUTES ---------------- */
app.use(API_VERSION, routes);


export default app;