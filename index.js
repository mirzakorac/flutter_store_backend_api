import express from 'express';
import mongoose from "mongoose";
import authRoutes from "./routes/auth.js"


const PORT = 3000

const app = express();
app.use(express.json());

app.use(authRoutes)

const DB = "mongodb+srv://mirzakorac:talia2024@cluster0.hegdlxh.mongodb.net/?appName=Cluster0"

mongoose.connect(DB).then(() => {
  console.log("DB Connected!");
})

app.listen(PORT, "0.0.0.0",() => {
  console.log(`Server started on port ${PORT}`);
})
