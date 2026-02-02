import { UserModel } from "../../database/models/users.model.js";
import { transactionModel } from "../../database/models/transaction.model.js";
export const create_user = async(userData)=>{
    let {name , email, password}  = userData
    const user = await UserModel.create({name, email, password});
    if (user){
        return {message:"user created successfully",user};
    }else{
        return {message:"user not created"};
    }
}

export const login_user = async(userData)=>{
    let {email,password} = userData;
    let user = await UserModel.findOne({email,password});
    if (user){
        return {message:`welcome ${user.name}`,User:user.email};
    }else{
        return {message:"user not login"};
    }
}

export const deposit = async(userId,amount)=>{
    let user = await UserModel.findById(userId);
    if (user){
        user.balance += amount;
        await user.save();
        let transaction = await transactionModel.create({
            userId: user._id,
            amount: amount,
            type: "deposit",
            balanceAfter: user.balance,
        })
        return {message:"deposit successfully",User:user,Transcation:transaction};
    }else{
        return {message:"user not found"};
    }
}
export const withdraw = async(userId,amount)=>{
    let user = await UserModel.findById(userId);
    if (user){
        if (user.balance < amount){
            return {message:"your amount is bigger than your balance"};
        }
        user.balance -= amount;
        await user.save();
        let transaction = await transactionModel.create({
            userId: user._id,
            amount: amount,
            type: "withdraw",
            balanceAfter: user.balance,
        })
        return {message:"withdraw successfully",User:user,Transcation:transaction};
    }else{
        return {message:"user not found"};
    }
}

export const get_balance = async(userId)=>{
    let user = await UserModel.findById(userId);
    if(user){
        let balance = user.balance;
        let User = {
            name:user.name,
            email:user.email
        }
        return {message:"success",balance,User};
    }else{
        return {message:"user Not Found"}
    }
}

export const get_transaction = async(userId)=>{
    let transaction = await transactionModel.find({userId}).sort({createdAt:-1});
    if(transaction){
        return {message:"success",transaction};
    }else{
        return {message:"transaction Not Found"}
    }
}