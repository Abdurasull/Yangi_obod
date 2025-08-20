"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const telegraf_1 = require("telegraf");
const config_1 = require("./config");
const start_1 = require("./handlers/start");
const street_1 = require("./handlers/street");
const mongo_1 = require("./database/mongo");
const household_1 = require("./handlers/household");
const simcard_1 = require("./handlers/simcard");
const menuHandler_1 = require("./handlers/menuHandler");
const Config_1 = require("./models/Config");
const activSimCards_1 = require("./handlers/activSimCards");
const Street_1 = require("./models/Street");
const noActiveSimCards_1 = require("./handlers/noActiveSimCards");
const Household_1 = require("./models/Household");
if (!config_1.config.BOT_TOKEN) {
    console.error("BOT_TOKEN is not defined in the config.");
    process.exit(1);
}
if (!config_1.config.MONGO_URL) {
    console.error("MONGO_URI is not defined in the config.");
    process.exit(1);
}
const bot = new telegraf_1.Telegraf(config_1.config.BOT_TOKEN);
// Session middleware
bot.use((0, telegraf_1.session)({ defaultSession: () => ({}) }));
bot.hears("📱 SIM kartani to‘liq taqdim qilganlar", activSimCards_1.activSimCardsHandler);
// SIM taqdim qilmaganlar
bot.hears("🚫 SIM taqdim qilmaganlar", noActiveSimCards_1.noActiveSimCards);
// Umumiy hisobot
bot.hears("📊 Umumiy hisobot", async (ctx) => {
    const streets = await Street_1.Street.find().populate("houseHolders");
    const j = 0;
    let simCount = 0;
    let simMaxCount = 0;
    let allHouseholds = 0;
    const countStreet = streets.length;
    for (let i = 0; i < countStreet; i++) {
        const street = streets[i];
        const lengthHouse = street.houseHolders?.length || 0;
        if (street.houseHolders) {
            for (let j = 0; j < lengthHouse; j++) {
                allHouseholds++;
                const household = street.houseHolders[j];
                simMaxCount += household.maxSimCards || 0;
                if (household.simCards?.length != household.maxSimCards) {
                    simCount += household.simCards?.length || 0;
                }
            }
        }
    }
    const message = `
<b>📊 Umumiy hisobot</b>

🏠 <i>Ko‘cha boshilar soni:</i> <b>${countStreet}</b> ta
👨‍👩‍👧‍👦 <i>Xonadonlarning to'liq soni:</i> <b>${allHouseholds}</b> ta

📶 <i>SIM kartalarning jami soni:</i> <b>${simMaxCount}</b> ta
✅ <i>Taqdim qilingan SIM kartalar:</i> <b>${simMaxCount - simCount}</b> ta
❌ <i>Taqdim qilinmagan SIM kartalar:</i> <b>${simCount}</b> ta

🙏 <b>Ma’lumotlarni o‘z vaqtida taqdim etgan barcha ko‘cha boshilar va xonadonlarga katta rahmat!</b>
Sizlarning mas’uliyatingiz tufayli ishlarimiz samarali kechmoqda.

${simCount === 0
        ? `🎉 <b>Ajoyib natija!</b>
Hech bir oila e’tibordan chetda qolmadi. Barcha SIM kartalar o‘z vaqtida topshirildi.
Sizlarning faol ishtirokingiz mahallamiz ravnaqi va yoshlarimizning yorqin kelajagi uchun katta hissa bo‘lib xizmat qilmoqda 👏`
        : `⚠️ <b>E’tibor bering!</b>
Hali <b>${simCount}</b> ta SIM karta topshirilmagan. Iltimos, imkon qadar tezroq topshiring.
Har bir SIM kartaning o‘z vaqtida taqdim etilishi mahallamiz rivoji uchun juda muhim.

📌 Aziz yurtdoshlar!
Bu ishimiz — faqat raqam yig‘ish emas, balki <b>mahallamiz ravnaqi va kelajagi uchun qadam</b>dir.
Birgalikda — biz yanada kuchli bo‘lamiz! 💪🌟`}
`;
    await ctx.reply(message, { parse_mode: "HTML" });
    // bu yerda bazadan SIM taqdim qilganlarni chiqarasan
});
bot.start(start_1.startHandler);
bot.command("menu", menuHandler_1.menuHandler);
bot.action("streets", street_1.streetHandler);
bot.action("add_street", street_1.addStreetHandler);
bot.action("add_household_el", async (ctx) => {
    const configVariableSchema = new Config_1.Configvariable({
        admins: ['123456789'], // Adminlar ro'yxati
    });
    ctx.session.awaiting = "add_household";
    ctx.reply(`📌 Iltimos, uy ma’lumotlarini quyidagicha kiriting:

        🏠 Uy egasi / uy nomi
        
        🔢 # belgisidan keyin voyaga yetganlar soni`);
});
bot.action("add_simcard", async (ctx) => {
    ctx.session.awaiting = "add_simcard";
    ctx.reply("SIM karta raqamini kiriting:");
});
bot.action("delete_House", async (ctx) => {
    const deleteId = ctx.session.id;
    await Household_1.Household.findByIdAndDelete(deleteId);
    ctx.reply("Xonadon o‘chirildi.");
    ctx.session.id = undefined;
});
bot.on("text", street_1.saveStreedNameHandler);
bot.action(/street-(.+)/, household_1.allHouseholdsHandler);
bot.action("edit_street", street_1.editStreetHandler);
bot.action(/household-(.+)/, simcard_1.allSimCardsHandler);
bot.action("edit_houseHold", household_1.editHouseholdHandler);
// bot.command("simcard", simcardHandler);
(async () => {
    await (0, mongo_1.connectDB)();
    bot.launch();
    console.log("Bot ishga tushdi 🚀");
})();
