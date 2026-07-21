const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    first_name: { type: String, required: true, min: 3, max: 40 },
    last_name: { type: String, required: true, min: 3, max: 40 },
    email: { type: String, required: true },
    phone_no: { type: Number, required: true },
    address: {
        door_no: { type: String, required: true },
        street: { type: String, required: true },
        city: { type: String, required: true },
        state: { type: String, required: true },
        pincode: { type: String, required: true }
    },
    password: { type: String, required: true }
}, { timeStramps: true });

const userModel = mongoose.model('users', userSchema);

module.exports = userModel;