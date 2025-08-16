import mongoose from "mongoose";
import { config } from "../config";
import { logger } from "../utils/logger";

export const connectDB = async () => {
    try{
        logger.info(`Connecting to the database... ${config.MONGO_URL}`);
        await mongoose.connect(config.MONGO_URL);
        logger.info('Database connected successfully');
    } catch (err) {
        console.error('Database connection error:', err);
        process.exit(1);
    }
}