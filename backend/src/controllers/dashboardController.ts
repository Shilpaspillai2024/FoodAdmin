import { Request,Response,NextFunction } from "express";
import Orders from "../models/Orders";
import Product from "../models/Product";
import User from "../models/User";

export const getDashboard=async(req:Request,res:Response,next:NextFunction)=>{
    try {
        const totalUsers=await User.countDocuments()
        const totalProducts=await Product.countDocuments()
        const totalOrders=await Orders.countDocuments()

        const revenue=await Orders.aggregate([{$group:{_id:null,total:{$sum:'$totalAmount'}}}]);

        const totalRevenue=(revenue[0] && revenue[0].total) ? revenue[0].total : 0;
        res.json({ totalUsers, totalProducts, totalOrders, totalRevenue });
        
    } catch (error) {
        next(error)
    }
}