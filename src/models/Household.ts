import { model, Schema } from "mongoose";
import { ISimCard } from "./SimCard";
import { IStreet } from "./Street";

export interface IHousehold {
    _id: string;
    ownerHouse: string;
    simCards?: Array<ISimCard>;
    ownerStreet: IStreet;
    maxSimCards?: number; // Optional field to limit the number of SIM cards
}

const householdSchema = new Schema<IHousehold>({
    ownerHouse: { type: String, required: true },
    simCards: [{ type: Schema.Types.ObjectId, ref: 'SimCard' }],
    ownerStreet: { type: Schema.Types.ObjectId, ref: "Street", required: true },
    maxSimCards: { type: Number, default: 2 } // Default limit for SIM cards
}, {
    timestamps: true,
    versionKey: false
});

export const Household = model("Household", householdSchema);