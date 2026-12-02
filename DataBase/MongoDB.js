const mongoose = require('mongoose');

const ConnectDB = async () => {
    try {
        const url = process.env.MONGO_URL;
        if (!url) {
            throw new Error("MONGO_URL is not defined in environment variables");
        }
        await mongoose.connect(url);
        console.log("MongoDB Connected");
    } catch (error) {
        console.error("MongoDB connection error:", error.message);
        process.exit(1);
    }
};
module.exports = ConnectDB;