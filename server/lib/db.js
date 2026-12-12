import mongoose from "mongoose";
import dns from "dns";

// Node's resolver defaults to 127.0.0.1 on this machine, which breaks mongodb+srv lookups
dns.setServers(["8.8.8.8", "1.1.1.1"]);

// Function to connect to the mongodb database
export const connectDB = async () =>{
    try {
        mongoose.connection.on('connected', ()=> console.log('Database Connected'));
       await mongoose.connect(`${process.env.MONGODB_URI}/chat-app`) 
    } catch (error) {
        console.log(error);
    }
}