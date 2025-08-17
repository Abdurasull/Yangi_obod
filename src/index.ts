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

bot.hears("📱 SIM taqdim qilganlar", async (ctx) => {
    await ctx.reply("✅ SIM karta taqdim qilgan xonadonlar ro‘yxati:");
    // bu yerda bazadan SIM taqdim qilganlarni chiqarasan
});

// SIM taqdim qilmaganlar
bot.hears("🚫 SIM taqdim qilmaganlar", async (ctx) => {
    await ctx.reply("❌ SIM karta taqdim qilmagan xonadonlar ro‘yxati:");
    // bu yerda bazadan SIM taqdim qilmaganlarni chiqarasan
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