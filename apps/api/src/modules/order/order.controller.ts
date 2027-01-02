import type { Request, Response } from "express";
import {
  createOrderService,
  getOrdersService,
  getOrderByIdService,
} from "./order.service";
import type {
  CreateOrderSchema,
  GetOrdersQuerySchema,
} from "./order.validation";

const serializeBigInt = (data: unknown) =>
  JSON.parse(
    JSON.stringify(data, (_, value) =>
      typeof value === "bigint" ? value.toString() : value,
    ),
  );

export const createOrderController = async (req: Request, res: Response) => {
  try {
    const order = await createOrderService(
      res.locals.userId,
      req.body as CreateOrderSchema,
    );

    res.status(201).json({ order: serializeBigInt(order) });
  } catch (error) {
    res.status(400).json({
      message:
        error instanceof Error ? error.message : "Unable to create order",
    });
  }
};

export const getOrdersController = async (req: Request, res: Response) => {
  try {
    const orders = await getOrdersService(
      res.locals.userId,
      req.query as GetOrdersQuerySchema,
    );

    res.status(200).json({ orders: serializeBigInt(orders) });
  } catch (error) {
    res.status(500).json({
      message:
        error instanceof Error ? error.message : "Unable to retrieve orders",
    });
  }
};

export const getOrderByIdController = async (req: Request, res: Response) => {
  try {
    const order = await getOrderByIdService(res.locals.userId, req.params.id);

    res.status(200).json({ order: serializeBigInt(order) });
  } catch (error) {
    res.status(404).json({
      message:
        error instanceof Error ? error.message : "Unable to retrieve order",
    });
  }
};
