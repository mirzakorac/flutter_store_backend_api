import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        validate: {
            validator: (value) => {
                const result = /^[a-z0-9]+@[a-z0-9]+\.[a-z0-9]+$/;
                return result.test(value);
            },
            message: 'Please enter a valid email address',
        }
    },
    state: {
        type: String,
        default: ""
    },
    city: {
        type: String,
        default: ""
    },
    locality: {
        type: String,
        default: ""
    },
    password: {
        type: String,
        required: true,
        validate: {
            validator: (value) => {
                // check if password 8 char long
                return value.length >= 8;
            },
            message: 'Password muss be at least 8 char long'
        }
    }
}, {timestamps: true});

const User = mongoose.model("User", userSchema);

export default User;