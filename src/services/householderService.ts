import { Household } from "../models/Household"

export const householdService = {
    async addHousehold(streetId: string, number: string) {
        const household = new Household({ street: streetId, number });
        return household.save();
    }
}