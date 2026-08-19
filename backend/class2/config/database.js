const mongoose = require('mongoose');

const dbConnect = async () =>{
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/mydatabase');
        console.log("Mongodb connected successfully");
    } catch (error) {
        console.error("MongoDb connectin failed:",error.message);
        process.exit(1);
    }
}

module.exports = connectDB;

