import { Context } from "telegraf";
import { Message } from "telegraf/typings/core/types/typegram";
import { simcardService } from "../services/simcardService";
import { Household } from "../models/Household";
import { MyContext } from "../models/MySession";

export const allSimCardsHandler = async (ctx: MyContext) => {
    
    const householdId = ctx.match![1];
    
    const household = await Household.findById(householdId).populate("simCards") || null;
    
    ctx.session!.id = householdId; // Store household ID in session for later use
    ctx.session!.awaiting = "add_simcard"; // Set session state to await
    if (household && household.simCards) {
        const simCardsButtons = household!.simCards.map(sim => [
            { text: sim.number, callback_data: `simcard-${sim._id}` }
        ]) || [];

        simCardsButtons.push(
            [{ text: "📱➕ Simkarta qo‘shish", callback_data: "add_simcard" }],
            [{ text: "📝 Xonadon egasi nomini o`zgartrish", callback_data: `edit_houseHold` }],
            [{ text: "🔙 Orqaga", callback_data: `street-${household.ownerStreet._id}` }, { text: "👉 🗑 O‘chirish", callback_data: `delete_House` }]
        );

        await ctx.editMessageText(`🏠 ${household.ownerHouse} uyidagi SIM kartalar ${household.maxSimCards} ta`, {
            reply_markup: {
                inline_keyboard: simCardsButtons,
            },
        });
    } else {
        await ctx.reply("Bu ko‘cha boshini topa olmadim.");
    }
}

export const NoSimCardsHandler = async (ctx: MyContext) => {
    const AllSimCards = await simcardService
}