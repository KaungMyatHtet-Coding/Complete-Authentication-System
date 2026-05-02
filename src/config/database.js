import mongoose from "mongoose";
import config from "./config.js";

async function connectDB() {
    try {
        await mongoose.connect(config.MONGO_URI, {
            serverSelectionTimeoutMS: 5000
        });
        console.log("Connected to DB");
    } catch (err) {
        console.error("DB ERROR:", err);
    }
}

export default connectDB;