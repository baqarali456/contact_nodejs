import mongoose from "mongoose";

const connectDB = async() => {
    try {
       const connectionInstance =  await mongoose.connect(`${process.env.MONGO_URI}/${process.env.MONGO_NAME}`);
       console.log("MongoDB connected in TRY BLOCK",connectionInstance.connection.host);
    } catch (error) {
        console.log("MongoDB connection failed in CATCH BLOCK",error);


        throw error;
    }
}


export {
    connectDB,
}