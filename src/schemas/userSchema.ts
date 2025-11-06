import mongoose from "mongoose";
import { IUser } from "../models/IUser";

const userSchema = new mongoose.Schema<IUser>({
    email: { type: String, required: true },
    password: { type: String, required: true }
}, { timestamps: true } );

const userCollection = mongoose.model<IUser>("users", userSchema);
export default userCollection;