import { Household } from "../models/Household"
import { IStreet } from "../models/Street";

export const householdService = {
    async addHousehold(ownerName: string,
        street: IStreet,
        maxSimCards: number) {
        const household = new Household({ 
            ownerHouse: ownerName,
            ownerStreet: street,
            maxSimCards: maxSimCards 
        });
        return household.save();
    }
}