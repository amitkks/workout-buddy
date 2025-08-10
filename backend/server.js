import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import workoutRouter from "./routes/workoutRoutes.js"
import connectDB from "./config/db.js";

dotenv.config();

const PORT = process.env.PORT || 5000;
const app = express();

app.use(cors())

app.use(express.json())

// app.use((req, res, next) => {
//     console.log(req.body)
//     console.log(req.path, req.method)
//     next();
// })

app.use("/api/workouts", workoutRouter)

app.listen(PORT, ()=>{
    connectDB();
    console.log("Server running")
})