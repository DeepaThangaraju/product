const { default: mongoose } = require("mongoose")

const connectDB = async (url) => {
    try {
        await mongoose.connect(url);
        console.log("DB connected")
    } catch (err) {
        console.log("Something went wrong on connection",err.message)
    }
}

module.exports = connectDB;