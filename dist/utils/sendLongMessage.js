"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendLongMessage = void 0;
const sendLongMessage = async function (ctx, text) {
    const parts = text.split("______________________________"); // har ko‘cha bo‘yicha bo‘lish
    for (const part of parts) {
        const trimmed = part.trim();
        if (trimmed.length > 0) {
            if (trimmed.length > 4096) {
                const messages = splitMessage(trimmed, 4096);
                for (const message of messages) {
                    await ctx.reply(message, { parse_mode: "HTML" });
                }
            }
            else
                await ctx.reply(trimmed, { parse_mode: "HTML" });
        }
    }
};
exports.sendLongMessage = sendLongMessage;
function splitMessage(text, size = 4096) {
    const parts = [];
    while (text.length > size) {
        // Kesib olish uchun limit bo‘ladigan joy
        let chunk = text.substring(0, size);
        // Agar bo‘lak o‘rtada tugasa, oxirgi "\n" ni topamiz
        const lastNewLine = chunk.lastIndexOf("\n");
        if (lastNewLine !== -1) {
            // Agar yangi qator topilsa, shu yerda bo‘lamiz
            chunk = text.substring(0, lastNewLine);
            text = text.substring(lastNewLine + 1);
        }
        else {
            // Agar qator bo‘lmasa, majbur kesib yuboramiz
            text = text.substring(size);
        }
        parts.push(chunk);
    }
    // Qolganini ham qo‘shamiz
    if (text.length > 0) {
        parts.push(text);
    }
    return parts;
}
