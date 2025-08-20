"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.editHouseholdHandler = exports.allHouseholdsHandler = void 0;
const Street_1 = require("../models/Street");
const allHouseholdsHandler = async (ctx) => {
    const streetId = ctx.match[1];
    ctx.session.id = streetId; // Store street ID in session for later use
    const street = await Street_1.Street.findById(streetId).populate("houseHolders") || null;
    const householdButtons = street?.houseHolders?.map(household => [
        { text: household.ownerHouse || "Noma'lum", callback_data: `household-${household._id}` }
    ]) || [];
    householdButtons.push([{ text: "🏠➕ Xonadon qo‘shish", callback_data: "add_household_el" }], [{ text: "📝 Ko‘cha boshi nomini o‘zgartirish", callback_data: `edit_street` }]);
    try {
        await ctx.editMessageText(`🏠 ${street?.name} ko‘chasi`, {
            reply_markup: {
                inline_keyboard: householdButtons,
            },
        });
    }
    catch (e) {
        console.log("Error editing message:", e);
    }
};
exports.allHouseholdsHandler = allHouseholdsHandler;
const editHouseholdHandler = async (ctx) => {
    ctx.session.awaiting = "edit_household_name";
    ctx.reply("Iltimos, xonadon egasining yangi nomini kiriting va agar Paspott sonini ham o‘zgartirmoqchi bo`lsangiz, # belgisidan keyin voyaga yetganlar sonini kiriting:");
};
exports.editHouseholdHandler = editHouseholdHandler;
