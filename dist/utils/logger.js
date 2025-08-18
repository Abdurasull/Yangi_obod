"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logger = void 0;
exports.logger = {
    info: (mdg) => console.log(`\x1b[32m[INFO]\x1b[0m ${mdg}`),
    error: (mdg) => console.error(`\x1b[31m[ERROR]\x1b[0m ${mdg}`)
};
