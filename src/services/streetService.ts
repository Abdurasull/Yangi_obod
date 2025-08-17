import { Street } from "../models/Street"

export const streetService = {
    async addStreet(name: string) {
        const street = new Street({ name });
        return street.save();
    },
    async getAll() {
        return Street.find().populate("houseHolders");
    }
}