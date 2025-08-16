import { model, Schema } from "mongoose";
import { IHousehold } from "./Household";

export interface ISimCard {
    _id?: string;
    number: string;
    ownerHousehold: IHousehold;
}

const simCardSchema = new Schema<ISimCard>({
    ownerHousehold: { type: Schema.Types.ObjectId, ref: "Household", required: true },
    number: { type: String, required: true },
},
{
    timestamps: true,
    versionKey: false
});

export const SimCard = model("SimCard", simCardSchema);