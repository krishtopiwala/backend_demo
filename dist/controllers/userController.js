"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllUser = exports.registerUser = void 0;
const userSchema_1 = __importDefault(require("../schemas/userSchema"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const registerUser = async (request, response) => {
    try {
        let { email, password } = request.body;
        let salt = await bcryptjs_1.default.genSalt(10);
        let hashPassword = await bcryptjs_1.default.hash(password, salt);
        let userObj = {
            email: email,
            password: hashPassword
        };
        let newUser = await new userSchema_1.default(userObj).save()
            .then((newUser) => {
            console.log(newUser);
            response.status(201).json({ message: "User registered successfully!" });
        })
            .catch((error) => {
            console.error(error);
            response.status(400).json({ message: "Failed to register" });
        });
    }
    catch (error) {
        console.error(error);
        response.status(404).json({ message: "Not Found" });
    }
};
exports.registerUser = registerUser;
const getAllUser = async (request, response) => {
    try {
        await userSchema_1.default.find()
            .then((users) => {
            console.log(users);
            response.status(200).json({ "User": users });
        })
            .catch((error) => {
            console.log(error);
            response.status(400).json({ message: "No users yet!" });
        });
    }
    catch (error) {
        console.error(error);
        response.status(404).json({ message: "Not Found" });
    }
};
exports.getAllUser = getAllUser;
//# sourceMappingURL=userController.js.map