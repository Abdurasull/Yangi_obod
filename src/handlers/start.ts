import { Context } from "telegraf";

export const startHandler = async (ctx: Context) => {
    await ctx.reply(`👋 <b>Assalomu alaykum, ${ctx.from?.first_name}!</b>

📊 Ushbu bot orqali xonadonlar bo‘yicha SIM-kartalar holatini bilib olasiz.  

📱 *SIM taqdim qilganlar*  
🚫 *SIM taqdim qilmaganlar*  
🔢 Umumiy SIM-kartalar soni
📊 Umumiy hisobot  

👇 Quyidagi menyudan kerakli bo‘limni tanlang!
`, {
        reply_markup: {
            keyboard: [
                ["📱 SIM kartani to‘liq taqdim qilganlar"],
                ["🚫 SIM taqdim qilmaganlar"],
                ["📊 Umumiy hisobot"],
            ],
            resize_keyboard: true,   // tugmalarni ixchamlashtiradi
            one_time_keyboard: false // doimiy turadi
        },
        parse_mode: "HTML" // HTML formatida javob
    });
};