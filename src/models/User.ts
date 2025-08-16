import { model, Schema } from "mongoose";

const userSchema = new Schema({
    telegramId: { type: Number, required: true, unique: true },
    name: String
}, { timestamps: true,
    versionKey: false });


export const User = model("User", userSchema);