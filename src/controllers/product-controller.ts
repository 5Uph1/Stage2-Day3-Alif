import { prisma } from '../prisma/client'
import { Request, Response } from 'express'

export const getProducts = async (req:Request,res:Response) => {
    const { sortBy, order, minPrice, maxPrice , limit, offset } = req.query

    const filters: any = {}
    if (minPrice) filters.price = { gte: parseFloat(minPrice as string)}
    if (maxPrice) {
        filters.price = {
            ...(filters.price || {}),
            lte: parseFloat(maxPrice as string) 
        }
    }
    try {
        const products = await prisma.product.findMany({
            where: filters,
            orderBy: {
                [sortBy as string]: order as "asc" || "desc"
            },
            take: Number(limit),
            skip: Number(offset)
        });

        const total = await prisma.product.count({ where: filters})
        res.status(200).json({ total, data: products })
    } catch (error) {
        res.status(500).json({
            error: "Failed to fetch datas"
        })
    }
}

export const createProduct = async (req:Request,res:Response) => {
    try {
        const { name, price, stock } = req.body

        const newProduct = await prisma.product.create({
            data: { name, price: parseFloat(price), stock: parseInt(stock)}
        })

        res.status(201).json(newProduct)
    } catch (error) {
        res.status(500).json({
            error: "Failed to create product"
        })
    }
}

export const getProduct = async (req:Request,res:Response) => {
    try {
        const id = parseInt(req.params.id as string, 10);

        const product = await prisma.product.findUnique({ where: { id } });

        if(!product){
            return res.status(404).json({ error: "Data not found" })
        }

        res.status(200).json(product)
    } catch (error) {
        res.status(500).json({
            error: "Failed to fetch data"
        })
    }
}

export const updateProduct = async (req:Request,res:Response) => {
    try {
        const id = parseInt(req.params.id as string, 10);
        const { name, price } = req.body;

        const product = await prisma.product.update({ 
            where: { id }, 
            data: { 
                name : name,
                price: price ? price : undefined
            } 
        });
        res.status(200).json(product)
    } catch (error) {
        res.status(500).json({
            error: "Failed to fetch data"
        })
    }
}

export const deleteProduct = async (req:Request, res:Response) => {
    try {
        const id = parseInt(req.params.id as string, 10)
        await prisma.product.delete({where: { id }})
        res.status(201).json({
            message: "Delete success"
        })
    } catch (error) {
        res.status(500).json({
            error: "Failed to fetch data"
        })
    }
}