"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Street = void 0;
const mongoose_1 = require("mongoose");
const streetSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    houseHolders: [{ type: mongoose_1.Schema.Types.ObjectId, ref: "Household" }] // Reference to households on this street
}, {
    timestamps: true,
    versionKey: false
});
exports.Street = (0, mongoose_1.model)("Street", streetSchema);
