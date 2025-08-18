"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Household = void 0;
const mongoose_1 = require("mongoose");
const householdSchema = new mongoose_1.Schema({
    ownerHouse: { type: String, required: true },
    simCards: [{ type: mongoose_1.Schema.Types.ObjectId, ref: 'SimCard' }],
    ownerStreet: { type: mongoose_1.Schema.Types.ObjectId, ref: "Street", required: true },
    maxSimCards: { type: Number, default: 2 } // Default limit for SIM cards
}, {
    timestamps: true,
    versionKey: false
});
exports.Household = (0, mongoose_1.model)("Household", householdSchema);
