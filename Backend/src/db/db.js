const mongoose = require('mongoose');

async function connectDB() {
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Connected to Database")
    }catch(err){
        console.error("something worng to connet the database".err)
    }
    
}

module.exports = connectDB;