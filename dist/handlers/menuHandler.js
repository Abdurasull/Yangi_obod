"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.menuHandler = void 0;
const Config_1 = require("../models/Config");
const menuHandler = async (ctx) => {
    const adminsList = await Config_1.Configvariable.findById("68a0dd59b938549880c2e123");
    const userId = ctx.from?.id.toString() ?? '';
    if (adminsList?.admins.includes(userId)) {
        ctx.reply("🏠 Menyuni tanlang:", {
            reply_markup: {
                inline_keyboard: [
                    [{ text: "🏙 Ko‘cha Faollari", callback_data: "streets" }],
                ],
            },
        });
    }
    else {
        await ctx.reply("🔒 Ushbu buyruqdan faqatgina admin foydalana oladi");
    }
};
exports.menuHandler = menuHandler;
