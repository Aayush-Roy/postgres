import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { pool } from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import {errorHandler} from "./middlewares/errorHandler.js";
import createUserTable from "./data/createUserTable.js";
dotenv.config();
const app = express();
const PORT = process.env.PORT;


//middleware
app.use(express.json());
app.use(cors())

//routes
app.use(errorHandler);
createUserTable();
app.use("/api", userRoutes);

app.get("/", async(req, res) => {
    const result = await pool.query("SELECT current_database()");
    console.log(result.rows);
  res.send(`The db name is ${result.rows[0].current_database}`);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});