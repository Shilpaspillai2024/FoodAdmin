import { Request, Response, NextFunction } from "express";
import Product from "../models/Product";

export const getProducts = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const products = await Product.find().populate('categoryId');
    res.json(products);
  } catch (error) {
    next(error);
  }
};

export const addProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
};

export const updateProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!product)
      return res.status(404).json({ message: "Category not found" });
    res.json(product);
  } catch (error) {}
};

export const deleteProduct=async(req:Request,res:Response,next:NextFunction)=>{

    try {
        const product= await Product.findByIdAndDelete(req.params.id)
        if (!product) return res.status(404).json({ message: 'product not found' });
        res.json({message:"product deleted"})
        
    } catch (error) {
        next(error)
    }
}