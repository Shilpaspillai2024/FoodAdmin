import { Request, Response, NextFunction } from "express";

interface AppError extends Error {
  status?: number;
}

export const errorHanlder = (
  err: AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(err);
  const status = err.status ?? 500;
  const message = err.message || "Server Error";
  res.status(status).json({ message });
};
