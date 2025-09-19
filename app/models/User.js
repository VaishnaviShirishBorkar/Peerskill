import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    email:{
        type: String,
        required: true,
        unique: true
    },
     password:{
        type: String,
        required: true,
    },
    tokens: {
        type: Number,
        default: 100
    },
    skillsOffered: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Skill'
        }
    ],
    skillsBooked: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Skill'
        }
    ],

    bookings:  [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Booking'
        }
    ],
},
{timestamps: true}
);

export default mongoose.models.User || mongoose.model('User', UserSchema);