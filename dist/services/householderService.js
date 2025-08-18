"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.householdService = void 0;
const Household_1 = require("../models/Household");
exports.householdService = {
    async addHousehold(ownerName, street, maxSimCards) {
        const household = new Household_1.Household({
            ownerHouse: ownerName,
            ownerStreet: street,
            maxSimCards: maxSimCards
        });
        return household.save();
    }
};
