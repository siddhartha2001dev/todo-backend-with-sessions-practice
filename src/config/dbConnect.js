import mongoose from "mongoose";
import dotenv from "dotenv/config";

const url = process.env.URL;

export default async function dbConnect() {

    try {
        await mongoose.connect(url)
        console.log(`Mongo DB running successfully.`)
    } catch (error) {
        console.log(`error`, error);
    }

};