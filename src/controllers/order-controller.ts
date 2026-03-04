import { Request, Response } from "express";
import { prisma } from "../prisma/client";

export const getSummaryOrder = async (req:Request, res:Response) => {
    const { sortBy, order } = req.query
    try {
        const orders = await prisma.order.groupBy({
            by: ['userId'], 
            _count: {
                _all: true,
            }
        })

        const total = orders.length
        res.status(200).json({
            total,
            data: orders
        })
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch data"
        })
    }
}