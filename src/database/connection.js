import mongoose from "mongoose";
import env from "../../config/env.service.js";

const Database = async ()=>{
    await mongoose.connect(env.MONGO_URI).then(()=>{
        console.log("database connected")
    }).catch((err)=>{ 
        console.log("error while connecting database", err)
    })
}

export default Database;
