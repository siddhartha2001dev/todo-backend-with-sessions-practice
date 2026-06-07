import express from "express";
import { registerUser, userLogin, userLogOut } from "../controllers/usercontroller.js";
import { hashToken } from "../middleware/hashToken.js";


const userRoute = express.Router();

userRoute.post('/register', registerUser);
userRoute.post('/login', userLogin);
userRoute.delete('/logout', hashToken ,userLogOut);

export default userRoute;