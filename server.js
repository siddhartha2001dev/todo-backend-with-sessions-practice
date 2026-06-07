import express from "express";
import dotenv from "dotenv/config";
import dbConnect from "./src/config/dbConnect.js";
import userRoute from "./src/routers/userRouter.js";
import todoRouter from "./src/routers/todoRouter.js";

const app = express();
const port = process.env.PORT;

dbConnect()

app.use(express.json())
app.use('/user', userRoute);
app.use('/todo', todoRouter);


app.listen(port, () => {
    console.log(`Server is running at ${port}`);
});
