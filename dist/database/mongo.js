"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const config_1 = require("../config");
const logger_1 = require("../utils/logger");
const connectDB = async () => {
    try {
        logger_1.logger.info(`Connecting to the database... ${config_1.config.MONGO_URL}`);
        await mongoose_1.default.connect(config_1.config.MONGO_URL);
        logger_1.logger.info('Database connected successfully');
    }
    catch (err) {
        console.error('Database connection error:', err);
        process.exit(1);
    }
};
exports.connectDB = connectDB;
