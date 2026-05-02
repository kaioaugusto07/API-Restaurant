import { AppError } from "@/utils/AppError";
import { Request, Response, NextFunction } from "express";

export function errorHandling(err: any, req: Request, res: Response, _: NextFunction) {
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({ message: err.mensage });
    }

    return res.status(500).json({ message: "Internal Server Error" });
}   