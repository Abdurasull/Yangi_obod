"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.streetService = void 0;
const Street_1 = require("../models/Street");
exports.streetService = {
    async addStreet(name) {
        const street = new Street_1.Street({ name });
        return street.save();
    },
    async getAll() {
        return Street_1.Street.find().populate("houseHolders");
    }
};
