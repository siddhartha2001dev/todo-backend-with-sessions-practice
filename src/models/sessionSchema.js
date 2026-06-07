import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        default: true
    }

}, {timestamps: true})

export default mongoose.model('session', sessionSchema);