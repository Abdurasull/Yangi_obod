import { Context } from "telegraf";
import { Street } from "../models/Street";
import { MyContext } from "../models/MySession";
import { Household } from "../models/Household";
import { SimCard } from "../models/SimCard";

export const streetHandler = async (ctx: Context) => {
    const streets = await Street.find().populate("houseHolders");
    const buttons = streets.map(street => [{ text: street.name, callback_data: `street-${street._id}` }]);
    buttons.push([{ text: "👤➕ Ko‘cha boshlig‘ini qo‘shish", callback_data: "add_street" }]);
    await ctx.editMessageText("🏙 Ko‘chalar:", {
        reply_markup: {
            inline_keyboard: buttons,
        },
    })
}

export const addStreetHandler = async (ctx: MyContext) => {
    ctx.session!.awaiting = "street_name";
    ctx.reply("Ko`cha boshini kiriting:");
}

export const saveStreedNameHandler = async (ctx: MyContext) => {
    if(ctx.session!.awaiting === "street_name" && ctx.message && "text" in ctx.message) {
        const streetName = ctx.message.text.trim();
        const street = new Street({ name: streetName });
        await street.save();
        ctx.session!.awaiting = undefined;
        await ctx.reply(`Ko‘cha boshi qo‘shildi`);
    }
    if (ctx.session!.awaiting === 'add_household') {
        const streetId = ctx.session!.id;
        const street = await Street.findById(streetId);

        if (street && ctx.message && "text" in ctx.message) {
            const maxSimCards = ctx.message?.text.split("#")[1] ? parseInt(ctx.message.text.split("#")[1]) : 2; // Default to 2 if not specified
            const houseHolder = await new Household({
                ownerHouse: ctx.message?.text.split("#")[0] || "Noma'lum",
                ownerStreet: street,
                maxSimCards: maxSimCards
            }).save();

            street.houseHolders?.push(houseHolder);
            await street.save();


        } else {
            await ctx.reply("Bu ko‘cha boshini topa olmadim.");
        }
    }
    if(ctx.session!.awaiting === 'add_simcard') {
        const householdId = ctx.session!.id;
        const household = await Household.findById(householdId);

        console.log(`Adding SIM card for household ID: ${household!.maxSimCards}`);
        

        if (household && ctx.message && "text" in ctx.message) {
            if (household!.simCards!.length < household!.maxSimCards!) {
                const simCardNumber = ctx.message.text.trim();
                const simCard = new SimCard({ number: simCardNumber,
                    ownerHousehold: household._id
                 });
                await simCard.save();

                household!.simCards!.push(simCard);
                await household.save();

                await ctx.reply(`SIM karta qo‘shildi: ${simCardNumber}`);
            } else {
                await ctx.reply("Bu uy uchun SIM kartalar soni chegaralangan.");
            }
        } else {
            await ctx.reply("Bu uy boshini topa olmadim.");
        }
    }
}