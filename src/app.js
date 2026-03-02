import express from "express";
import cors from "cors";
import summaryRoutes from "./routes/summary.routes.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();

app.use(cors());
app.use(express.json());

// Rotas
app.use("/", summaryRoutes);

// Middleware Global de Tratamento de Erros
app.use(errorHandler);

export default app;
