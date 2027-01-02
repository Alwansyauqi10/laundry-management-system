import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import { authRoutes } from "./modules/auth/auth.routes";
import { addressRoutes } from "./modules/address/address.routes";
import userRouter from "./modules/user/user.router";
import outletRouter from "./modules/outlet/outlet.router";
import { globalError, notFoundError } from "./utils/errors";
import attendanceRouter from "./modules/attendance/attendance.router";
import laundryItemRouter from "./modules/laundry-item/laundry-item.router";
import attendanceReportRouter from "./modules/attendance-report/attendance-report.router";
import dashboardRouter from "./modules/dashboard/dashboard.router";

import assignmentRouter from "./modules/assignment/assignment.router";
import adminOrderRouter from "./modules/admin-order/admin-order.router";
import orderRouter from "./modules/order/order.router";

const app = express();

// Security
app.use(helmet());

// CORS
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

// Request parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// HTTP logger
app.use(morgan("dev"));

// Health check
app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Laundry Management API is running",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/addresses", addressRoutes);
app.use("/api/orders", orderRouter);
app.use("/api/users", userRouter);
app.use("/api/outlets", outletRouter);
app.use("/api/laundry-items", laundryItemRouter);
app.use("/api/assignments", assignmentRouter);
app.use("/api/admin/orders", adminOrderRouter);
app.use("/api/attendance", attendanceRouter);
app.use("/api/attendance-reports", attendanceReportRouter);
app.use("/api/dashboard", dashboardRouter);
app.use(notFoundError);
app.use(globalError);

export default app;
