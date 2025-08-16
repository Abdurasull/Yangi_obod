import { model, Schema } from "mongoose";
import { IHousehold } from "./Household";

export interface IStreet {
    _id?: string
    name: string;
    houseHolders?: Array<IHousehold> 
}

const streetSchema = new Schema<IStreet>({
    name: { type: String, required: true},
    houseHolders: [{ type: Schema.Types.ObjectId, ref: "Household" }] // Reference to households on this street
},
{
    timestamps: true,
    versionKey: false
});

export const Street = model("Street", streetSchema);