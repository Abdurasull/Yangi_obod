"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SimCard = void 0;
const mongoose_1 = require("mongoose");
const simCardSchema = new mongoose_1.Schema({
    ownerHousehold: { type: mongoose_1.Schema.Types.ObjectId, ref: "Household", required: true },
    number: { type: String, required: true },
}, {
    timestamps: true,
    versionKey: false
});
exports.SimCard = (0, mongoose_1.model)("SimCard", simCardSchema);
