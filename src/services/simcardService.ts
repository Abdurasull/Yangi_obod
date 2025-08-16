import { SimCard } from "../models/SimCard"

export const simcardService = {
    async addSimCard(householdId: string, number: string) {
        const simcard = new SimCard({ household: householdId, number });
        return simcard.save();
    }
}