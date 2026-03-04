import { prisma } from "../connections/client";
import { Request, Response } from "express";

export const getComments = async (req:Request,res:Response) => {
    const postId  = req.params.id
    const { sortBy, order, limit, offset } = req.query
    const filters: any = {
        postId: Number(postId)
    }

    try {
        const comments = await prisma.comment.findMany({
            where: filters,
            orderBy: {
                [sortBy as string]: order as "asc" || "desc"
            },
            take: Number(limit),
            skip: Number(offset)
        });

        const total = await prisma.comment.count({ where: filters})
        res.status(200).json({ total, data: comments })
    } catch (error) {
        res.status(500).json({
            error: "Failed to fetch datas"
        })
    }
}

export const countComment = async (req:Request, res:Response) => {
    try {
        const orders = await prisma.comment.groupBy({
            by: ['postId'], 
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