import { model, Schema } from "mongoose";

export interface IConfigVariable {
    admins: Array<string>;
}

const configVariableSchema = new Schema<IConfigVariable>({
    admins: Array<string>
}, {
    timestamps: true,
    versionKey: false
});

export const Configvariable = model("ConfigVariable", configVariableSchema);
