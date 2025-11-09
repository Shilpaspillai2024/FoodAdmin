import { NextFunction, Request, Response } from "express";
import Orders from "../models/Orders";
import Product from "../models/Product";
import { OrderItemInput } from "../types/OrderItemInput";

interface CreateOrderBody {
  userId: string;
  items: OrderItemInput[];
}

export const createOrder = async (
  req: Request<{}, {}, CreateOrderBody>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { userId, items } = req.body;

    if (!userId || !items?.length) {
      return res.status(400).json({ message: "Invalid order data" });
    }

    const enrichedItems = await Promise.all(
      items.map(async (it) => {
        const product = await Product.findById(it.productId);
        if (!product) throw new Error(`Product not found: ${it.productId}`);

        return {
          productId: product._id,
          quantity: it.quantity,
          price: product.price,
        };
      })
    );

    const totalAmount = enrichedItems.reduce(
      (sum, it) => sum + it.price * it.quantity,
      0
    );

    const order = new Orders({ userId, items: enrichedItems, totalAmount });
    await order.save();

    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

export const getOrders = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const orders = await Orders.find()
      .populate("userId")
      .populate("items.productId");
    res.json(orders);
  } catch (error) {
    next(error);
  }
};
