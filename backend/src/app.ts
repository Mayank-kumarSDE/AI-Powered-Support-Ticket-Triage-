import express from "express";
import cors from "cors";
import { analyzeTicket, getTickets } from "./controllers/ticket.controller";

const app = express();

app.use(cors());
app.use(express.json());

app.post("/tickets/analyze", analyzeTicket);
app.get("/tickets", getTickets);

export default app;