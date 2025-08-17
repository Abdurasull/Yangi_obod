import { SimCard } from "../models/SimCard"

export const simcardService = {
    async addSimCard(simCardNumber: string, number: string) {
        const simcard = new SimCard({ 
            number: simCardNumber,
            ownerHousehold: number 
        });
        return simcard.save();
    }
}