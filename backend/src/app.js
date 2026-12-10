import express from "express";
import { DB_NAME } from "./config/constants.js";

const app = express(); //create an express app

app.use(express.json());

// routes import
import userRoutes from "./routes/user.route.js";

// routes declaration
app.use("/api/v1/users", userRoutes);

// example route: http://localhost:4000/api/v1/users/register

export default app;
