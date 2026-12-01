const mongoose = require('mongoose');

const ConnectDB = async ()=> {
    try {ProcessingInstruction.env.MONGO_URL
await mongoose.connect(L);
console.log("MongoDB Connected")
    }
    catch(error) {
console.log(error.message);
    }
    
};
module.exports = ConnectDB;