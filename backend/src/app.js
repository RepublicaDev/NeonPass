import express from "express";
import cors from "cors";
import eventRoutes from "./routes/eventRoutes.js";
import ticketRoutes from "./routes/ticketRoutes.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

// Rotas
app.use("/api/events", eventRoutes);
app.use("/api/tickets", ticketRoutes);

// Rota de teste
app.get("/", (req, res) => {
  res.json({ message: "API Ticket Dourado funcionando!" });
});

export default app;