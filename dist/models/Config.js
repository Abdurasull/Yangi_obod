"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Configvariable = void 0;
const mongoose_1 = require("mongoose");
const configVariableSchema = new mongoose_1.Schema({
    admins: (Array)
}, {
    timestamps: true,
    versionKey: false
});
exports.Configvariable = (0, mongoose_1.model)("ConfigVariable", configVariableSchema);
