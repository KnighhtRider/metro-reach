import express from "express";
import { corsConfig } from "./config/cors.js";
import routes from "./routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";

const app = express();

app.use(express.json());
app.use(corsConfig);

app.use("/api", routes);

// Error Middleware (last)
app.use(errorHandler);

export default app;
