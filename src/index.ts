import { session, Telegraf } from "telegraf";
import { config } from "./config";
import { startHandler } from "./handlers/start";
import { addStreetHandler, editStreetHandler, saveStreedNameHandler, streetHandler } from "./handlers/street";
import { connectDB } from "./database/mongo";
import { MyContext, MySession } from "./models/MySession";
import { allHouseholdsHandler, editHouseholdHandler } from "./handlers/household";
import { allSimCardsHandler } from "./handlers/simcard";
import { menuHandler } from "./handlers/menuHandler";
import { Configvariable } from "./models/Config";
import { activSimCardsHandler } from "./handlers/activSimCards";
import { IStreet, Street } from "./models/Street";
import { noActiveSimCards } from "./handlers/noActiveSimCards";
import { Household } from "./models/Household";

if(!config.BOT_TOKEN){
    console.error("BOT_TOKEN is not defined in the config.");
    process.exit(1);
}

if(!config.MONGO_URL){
    console.error("MONGO_URI is not defined in the config.");
    process.exit(1);
}

const bot = new Telegraf<MyContext>(config.BOT_TOKEN);

// Session middleware
bot.use(session({ defaultSession: (): MySession => ({}) }));

bot.hears("📱 SIM kartani to‘liq taqdim qilganlar", activSimCardsHandler);

// SIM taqdim qilmaganlar
bot.hears("🚫 SIM taqdim qilmaganlar", noActiveSimCards );
// Umumiy hisobot
bot.hears("📊 Umumiy hisobot", async (ctx: MyContext) => {
    const streets: IStreet[] = await Street.find().populate("houseHolders");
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
Birgalikda — biz yanada kuchli bo‘lamiz! 💪🌟`
        }
`;

    await ctx.reply(message, { parse_mode: "HTML" });
    // bu yerda bazadan SIM taqdim qilganlarni chiqarasan
});

bot.start(startHandler);
bot.command("menu", menuHandler);
bot.action("streets", streetHandler);
bot.action("add_street", addStreetHandler)
bot.action("add_household_el", async (ctx: MyContext) => {
   
    const configVariableSchema = new Configvariable({
        admins: ['123456789'], // Adminlar ro'yxati
    })
    ctx.session!.awaiting = "add_household";
    ctx.reply(`📌 Iltimos, uy ma’lumotlarini quyidagicha kiriting:

        🏠 Uy egasi / uy nomi
        
        🔢 # belgisidan keyin voyaga yetganlar soni`);
    });
    bot.action("add_simcard", async (ctx: MyContext) => {
    ctx.session!.awaiting = "add_simcard";
    ctx.reply("SIM karta raqamini kiriting:");
});
bot.action("delete_House", async (ctx: MyContext) => {
    const deleteId = ctx.session!.id;
    await Household.findByIdAndDelete(deleteId);
    ctx.reply("Xonadon o‘chirildi.");
    ctx.session!.id = undefined;
    
});
bot.on("text", saveStreedNameHandler);
bot.action(/street-(.+)/, allHouseholdsHandler);
bot.action("edit_street", editStreetHandler);
bot.action(/household-(.+)/, allSimCardsHandler);
bot.action("edit_houseHold", editHouseholdHandler);


// bot.command("simcard", simcardHandler);

(async () => {
    await connectDB();
    bot.launch();
    console.log("Bot ishga tushdi 🚀");
})();