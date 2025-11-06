import { Request, Response } from "express";
import { IUser } from "../models/IUser";
import userCollection from "../schemas/userSchema";
import bcryptjs from "bcryptjs";

export const registerUser = async (request : Request, response : Response) => {
    try {
        let { email, password } = request.body;

        let salt = await bcryptjs.genSalt(10);
        let hashPassword = await bcryptjs.hash(password, salt);

        let userObj : IUser = {
            email: email,
            password: hashPassword
        };

        let newUser = await new userCollection(userObj).save()
        .then((newUser) => {
            console.log(newUser);
            response.status(201).json({ message: "User registered successfully!" });
        })
        .catch((error) => {
            console.error(error);
            response.status(400).json({ message: "Failed to register" });
        })
    } catch (error) {
        console.error(error);
        response.status(404).json({ message: "Not Found" });
    }
};

export const getAllUser = async (request : Request, response : Response) => {
    try {
        await userCollection.find()
        .then((users) => {
            console.log(users);
            response.status(200).json({ "User": users });
        })
        .catch((error) => {
            console.log(error);
            response.status(400).json({ message: "No users yet!" });
        })
    } catch (error) {
        console.error(error);
        response.status(404).json({ message: "Not Found" });
    }
};