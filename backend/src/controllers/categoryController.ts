import { Request, Response, NextFunction } from "express";
import Category from "../models/Category";

export const getCategories = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const catergories = await Category.find();
    res.json(catergories);
  } catch (error) {
    next(error);
  }
};

export const addCategory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const category = new Category(req.body);
    await category.save();
    res.status(201).json(category);
  } catch (error) {
    next(error);
  }
};

export const updateCategory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!category)
      return res.status(404).json({ message: "Category not found" });
    res.json(category);
  } catch (error) {}
};

export const deleteCategory=async(req:Request,res:Response,next:NextFunction)=>{

    try {
        const category= await Category.findByIdAndDelete(req.params.id)
        if (!category) return res.status(404).json({ message: 'category not found' });
        res.json({message:"category deleted"})
        
    } catch (error) {
        next(error)
    }
}