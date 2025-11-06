import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db";
import userRouter from "./routes/userRoutes/userRoutes";


const app : express.Application = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors({ origin: true, credentials: true }));

dotenv.config({path: "./.env"});

const PORT : Number = Number(process.env.PORT);
const DBURL : string = String(process.env.MONGO_URL_ATLAS);

connectDB(DBURL);

app.use("/api/users/", userRouter);

app.listen(PORT || 3002, () => {
    console.log("Server is started at PORT:", PORT);
});