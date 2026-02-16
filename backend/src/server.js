import express from "express";
import dotenv from "dotenv";
dotenv.config();

import authRoutes from "./routes/auth.route.js";
import messageRoute from "./routes/message.route.js";

const PORT = process.env.PORT || 3000;
const app = express();

app.use("/api/auth", authRoutes);
app.use("/api/messages", authRoutes);

app.listen(PORT, ()=>{
    console.log("server is running:" + PORT);
})