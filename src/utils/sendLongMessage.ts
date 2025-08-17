import { MyContext } from "../models/MySession";

export const sendLongMessage = async function (ctx: MyContext, text: String) {
    const parts = text.split("______________________________"); // har ko‘cha bo‘yicha bo‘lish
    for (const part of parts) {
        const trimmed = part.trim();
        if (trimmed.length > 0) {
            await ctx.reply(trimmed, { parse_mode: "HTML" });
        }
    }
}
