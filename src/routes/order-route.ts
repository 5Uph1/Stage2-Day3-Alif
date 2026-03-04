import express from "express";
import { getSummaryOrder } from "../controllers/order-controller";

export const routerOrder = express.Router()

routerOrder.get('/orders/summary', getSummaryOrder)