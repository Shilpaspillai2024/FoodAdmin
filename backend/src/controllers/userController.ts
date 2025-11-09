import { Request,Response,NextFunction} from "express";
import User from "../models/User";

export const getUsers=async(req:Request,res:Response,next:NextFunction)=>{

    try {
         const users=await User.find();
    res.json(users)
        
    } catch (error) {
        next(error)
    }
   
}


export const addUser=async(req:Request,res:Response,next:NextFunction)=>{
    try {

    const{name,email,mobile}=req.body;
    const user=new User({name,email,mobile})
    await user.save()
    res.status(201).json(user)
    } catch (error) {
        next(error)
    }
    
}


export const updateUser=async(req:Request,res:Response,next:NextFunction)=>{

    try {
        const user=await User.findByIdAndUpdate(req.params.id,req.body,{new:true})
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(user)
        
    } catch (error) {
        next(error)
    }
}

export const deleteUser=async(req:Request,res:Response,next:NextFunction)=>{

    try {
        const user= await User.findByIdAndDelete(req.params.id)
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json({message:"User deleted"})
        
    } catch (error) {
        next(error)
    }
}