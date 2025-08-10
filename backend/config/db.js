import mongoose from "mongoose";

const connectDB = async () =>{
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI)
        console.log("DATABASE CONNECTED")
        // console.log(conn.connection.host)
    }catch(error){
        console.error(error)
        process.exit(1); // Exit with failure
    }
}

export default connectDB;