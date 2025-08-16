import { Context } from "telegraf";
import { User } from "../models/User";

export const startHandler = async (ctx: Context) => {
    ctx.reply("🏠 Menyuni tanlang:", {
        reply_markup: {
            inline_keyboard: [
                [{ text: "🏙 Ko‘cha Faollari", callback_data: "streets" }],
            ],
        },
    });
};