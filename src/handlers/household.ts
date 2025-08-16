import { MyContext } from "../models/MySession";
import { Street } from "../models/Street";

export const allHouseholdsHandler = async (ctx: MyContext) => {
    const streetId = ctx.match![1];
    ctx.session!.id = streetId; // Store street ID in session for later use
    const street = await Street.findById(streetId).populate("houseHolders") || null;
    const householdButtons = street?.houseHolders?.map(household => [
        { text: household.ownerHouse || "Noma'lum", callback_data: `household-${household._id}` }
    ]) || [];
    householdButtons.push([{ text: "🏠➕ Xonadon qo‘shish", callback_data: "add_household_el" }]);
    await ctx.editMessageText(`🏠 ${street?.name} ko‘chasi`, {
        reply_markup: {
            inline_keyboard: householdButtons,
        },
    });
}