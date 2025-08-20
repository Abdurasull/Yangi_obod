"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.editStreetHandler = exports.saveStreedNameHandler = exports.addStreetHandler = exports.streetHandler = void 0;
const Street_1 = require("../models/Street");
const Household_1 = require("../models/Household");
const streetService_1 = require("../services/streetService");
const householderService_1 = require("../services/householderService");
const simcardService_1 = require("../services/simcardService");
const streetHandler = async (ctx) => {
    const streets = await Street_1.Street.find().populate("houseHolders");
    const buttons = streets.map(street => [{ text: street.name, callback_data: `street-${street._id}` }]);
    buttons.push([{ text: "👤➕ Ko‘cha boshlig‘ini qo‘shish", callback_data: "add_street" }]);
    await ctx.editMessageText("🏙 Ko‘chalar:", {
        reply_markup: {
            inline_keyboard: buttons,
        },
    });
};
exports.streetHandler = streetHandler;
const addStreetHandler = async (ctx) => {
    ctx.session.awaiting = "street_name";
    ctx.reply("Ko`cha boshini kiriting:");
};
exports.addStreetHandler = addStreetHandler;
const saveStreedNameHandler = async (ctx) => {
    if (ctx.session.awaiting === "street_name" && ctx.message && "text" in ctx.message) {
        const streetName = ctx.message.text.trim();
        await streetService_1.streetService.addStreet(streetName);
        ctx.session.awaiting = undefined;
        await ctx.reply(`Ko‘cha boshi qo‘shildi`);
    }
    if (ctx.session.awaiting === 'add_household') {
        const streetId = ctx.session.id;
        const street = await Street_1.Street.findById(streetId);
        if (street && ctx.message && "text" in ctx.message) {
            const maxSimCards = ctx.message?.text.split("#")[1] ? parseInt(ctx.message.text.split("#")[1]) : 2; // Default to 2 if not specified
            const ownerName = ctx.message?.text.split("#")[0] || "Noma'lum";
            const houseHolder = await householderService_1.householdService.addHousehold(ownerName, street, maxSimCards);
            street.houseHolders?.push(houseHolder);
            await street.save();
            await ctx.reply(`Xonadon qo‘shildi: ${ownerName}`);
        }
        else {
            await ctx.reply("Bu ko‘cha boshini topa olmadim.");
        }
    }
    if (ctx.session.awaiting === 'add_simcard') {
        const householdId = ctx.session.id;
        const household = await Household_1.Household.findById(householdId);
        if (household && ctx.message && "text" in ctx.message) {
            if (household.simCards.length < household.maxSimCards) {
                const simCardNumber = ctx.message.text.trim();
                const simCard = await simcardService_1.simcardService.addSimCard(simCardNumber, household._id);
                household.simCards.push(simCard);
                await household.save();
                await ctx.reply(`SIM karta qo‘shildi: ${simCardNumber}`);
            }
            else {
                await ctx.reply("Bu uy uchun SIM kartalar soni chegaralangan.");
            }
        }
        else {
            await ctx.reply("Bu uy boshini topa olmadim.");
        }
    }
    if (ctx.session.awaiting === 'edit_street_name' && ctx.message && "text" in ctx.message) {
        const streetId = ctx.session.id;
        const newStreetName = ctx.message.text.trim();
        const street = await Street_1.Street.findById(streetId);
        if (street) {
            street.name = newStreetName;
            await street.save();
            ctx.session.awaiting = undefined;
            await ctx.reply(`Ko‘cha boshining nomi o‘zgartirildi: ${newStreetName}`);
        }
        else {
            await ctx.reply("Bu ko‘cha boshini topa olmadim.");
        }
    }
    if (ctx.session.awaiting === 'edit_household_name' && ctx.message && "text" in ctx.message) {
        const householdId = ctx.session.id;
        if (ctx.message.text.indexOf("#") === -1) {
            const maxSimCards = 2;
            const newHouseholdName = ctx.message.text.trim();
        }
        else {
            const maxSimCards = parseInt(ctx.message.text.split("#")[1]) || 2; // Default to 2 if not specified
            const newHouseholdName = ctx.message.text.split("#")[0].trim();
            const household = await Household_1.Household.findById(householdId);
            if (household) {
                household.ownerHouse = newHouseholdName;
                household.maxSimCards = maxSimCards;
                await household.save();
                ctx.session.awaiting = undefined;
                await ctx.reply(`Xonadon egasining nomi o‘zgartirildi: ${newHouseholdName}`);
            }
            else {
                await ctx.reply("Bu xonadonni topa olmadim.");
            }
        }
    }
};
exports.saveStreedNameHandler = saveStreedNameHandler;
const editStreetHandler = async (ctx) => {
    ctx.session.awaiting = "edit_street_name";
    ctx.reply("Iltimos, ko‘cha boshining yangi nomini kiriting:");
};
exports.editStreetHandler = editStreetHandler;
