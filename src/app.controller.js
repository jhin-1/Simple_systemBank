import express from "express";
import env from "../config/env.service.js";
import Database from "./database/connection.js";
import UserRouer from "./modules/user/user.controller.js"
export const bootsrtap = async () => {
    const app = express();
    const port = env.PORT;
    app.use(express.json());
    app.use("/api",UserRouer);
    await Database();
    app.use((error,req,res,next)=>{ // error handling middleware
        res.status(500).json({message:" Internal Server Error", error});
    })
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
}