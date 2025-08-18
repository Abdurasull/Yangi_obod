"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.simcardService = void 0;
const SimCard_1 = require("../models/SimCard");
exports.simcardService = {
    async addSimCard(simCardNumber, number) {
        const simcard = new SimCard_1.SimCard({
            number: simCardNumber,
            ownerHousehold: number
        });
        return simcard.save();
    }
};
