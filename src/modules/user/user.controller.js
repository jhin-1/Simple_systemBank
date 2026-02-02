import { Router } from "express";
import * as user from "./user.service.js"
const router = Router();

router.post("/auth/signup", async(req, res)=>{
    let userData = req.body;
    let User = await user.create_user(userData);
    res.status(201).json({User});   
})

router.post("/auth/login",async(req,res)=>{
    let userData = req.body;
    let User = await user.login_user(userData);
    res.status(200).json(User);   
})

router.post("/account/deposit",async(req,res)=>{
    let {userId,amount} = req.body;
    let User = await user.deposit(userId,amount);
    res.status(200).json(User);   
})

router.post("/account/withdraw",async(req,res)=>{
    let {userId,amount} = req.body;
    let User = await user.withdraw(userId,amount);
    res.status(200).json(User);   
})

router.get("/account/balance/:id",async(req,res)=>{
    let User = await user.get_balance(req.params.id);
    res.status(200).json(User);   
})

router.get("/account/trancations/:id",async(req,res)=>{
    let User = await user.get_transaction(req.params.id);
    res.status(200).json(User);   
})






export default router;