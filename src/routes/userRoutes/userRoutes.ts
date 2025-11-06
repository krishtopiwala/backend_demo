import { Router, Request, Response } from "express";
import * as userController from "../../controllers/userController";

const userRouter : Router = Router();

/*
    @use: Register User
    @url: http://localhost:3001/api/users/register
    @params: email, password
    @method: POST
    @access: PUBLIC
*/
userRouter.post("/register", async (request : Request, response : Response) => {
    await userController.registerUser(request, response);
});

/*
    @use: Register User
    @url: http://localhost:3001/api/users/
    @params: no-params
    @method: GET
    @access: PUBLIC
*/
userRouter.get("/", async (request : Request, response : Response) => {
    await userController.getAllUser(request, response);
});

export default userRouter;