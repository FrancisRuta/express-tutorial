import dotenv from "dotenv";
import connectDB from "./config/database.js";
import app from "./app.js ";
import { error } from "node:console";

dotenv.config({
  path: "./.env",
});

const startServer = async () => {
  try {
    await connectDB();

    app.on("error", (error) => {
      console.log("ERROR", error);
      throw error;
    });

    app.listen(process.env.PORT || 8000, () => {
      console.log(`\n Server started !!!
        http://localhost:${process.env.PORT || 8000}`);
    });
  } catch (error) {
    console.log("Server failed to start !!!\n", error);
    process.exit(1);
  }
};

startServer();
