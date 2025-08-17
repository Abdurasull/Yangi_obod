import { Context } from "telegraf";
import { User } from "../models/User";
import { Configvariable } from "../models/Config";

export const menuHandler = async (ctx: Context) => {
    const adminsList = await Configvariable.findById("68a0dd59b938549880c2e123");
    const userId = ctx.from?.id.toString() ?? '';

    if(adminsList?.admins.includes(userId)) {
        ctx.reply("🏠 Menyuni tanlang:", {
            reply_markup: {
                inline_keyboard: [
                    [{ text: "🏙 Ko‘cha Faollari", callback_data: "streets" }],
                ],
            },
        });
    } else {
        await ctx.reply("🔒 Ushbu buyruqdan faqatgina admin foydalana oladi");
    }
};