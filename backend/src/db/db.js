const mongoose = require('mongoose');
const dns = require('node:dns');

dns.setServers(['8.8.8.8', '1.1.1.1'])

async function connectDB() {
    try{
        const url = process.env.MONGO_URI

        await mongoose.connect(url)
        console.log("Database Connected Successfully...");
    }catch(err){
        console.log("Database is note connected X", err.message);
    }
}
module.exports = connectDB;