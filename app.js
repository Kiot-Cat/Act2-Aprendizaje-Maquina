import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { test } from "./backend/controllers/facebook.controller.js";

dotenv.config()
mongoose.connect(process.env.url)
.then(() => console.log("si conecto"))
.catch((error) => console.log("no jalo"))
const app = express();

app.use(cors());
app.listen(4000, () => console.log("esta funcionando,si llego el comentario"))
test();