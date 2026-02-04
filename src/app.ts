import express, { Express, Request, Response } from "express";
import eventRoutes from "./api/v1/routes/eventRoutes";
import {HTTP_STATUS} from "./constants/httpConstants";

// Initialize Express application
const app: Express = express();

//Parsing Middleware
app.use(express.json());

interface HealthCheckResponse {
    status: string;
    uptime: number;
    timestamp: string;
    version: string;
}

app.get("/api/v1/health", (req: Request, res: Response) => {
    const healthData: HealthCheckResponse = {
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    };

    res.status(HTTP_STATUS.OK).json(healthData);
});

app.use("/api/v1/events", eventRoutes);

export default app;