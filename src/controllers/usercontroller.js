import userSchema from "../models/userSchema.js";
import bcrypt from "bcrypt";
import dotenv from "dotenv/config";
import jwt from "jsonwebtoken";
import sessionSchema from "../models/sessionSchema.js";

//register 
export const registerUser = async (req, res) => {

    try {
        const { userName, email, password } = req.body;

        const existing = await userSchema.findOne({ email })
        if (existing) {
            return res.status(400).json({
                successs: false,
                message: "User already registered!"
            });
        };

        const hashPassword = await bcrypt.hash(password, 10)
        const newUser = await userSchema.create({ userName, email, password: hashPassword });
        return res.status(201).json({
            success: true,
            message: "User register successful.",
            data: newUser
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    };
};


//login 
export const userLogin = async (req, res) => {

    try {
        const { email, password } = req.body;
        const user = await userSchema.findOne({ email })

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User don't exist"
            });
        }
        else {
            const matchedPassword = await bcrypt.compare(password, user.password)

            if (matchedPassword) {

                await sessionSchema.findOneAndDelete({ userId: user._id })
                await sessionSchema.create({ userId: user._id })

                const accessToken = jwt.sign({ id: user._id }, process.env.secretKey, { expiresIn: "7Days" });

                user.isLoggedIn = true;
                await user.save()
                return res.status(201).json({
                    success: true,
                    message: "user logged in successfully",
                    data: user,
                    accessToken: accessToken
                })

            } else if (!matchedPassword) {
                return res.status(401).json({
                    success: false,
                    message: "Mismatched credentials"
                });
            }
        }

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    };
};


//logout
export const userLogOut = async (req, res) => {

    try {
        const existing = await sessionSchema.findOne({ userId: req.userId });
        const user = await userSchema.findById({ _id: req.userId });

        if (existing) {
            await sessionSchema.findOneAndDelete({ userId: req.userId });
            user.isLoggedIn = false;
            await user.save();
            return res.status(200).json({
                success: true,
                message: "User logged out!"
            });
        }
        else {
            return res.status(404).json({
                success: false,
                message: "User had no session!"
            });
        };

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    };
};