import { Request, Response } from "express";
import { ticketSchema } from "../validations/ticket.validation";
import { TicketService } from "../services/ticket.service";

export const analyzeTicket = async (req: Request, res: Response) => {
  try {
    const parsed = ticketSchema.parse(req.body);

    const result = await TicketService.analyzeAndSave(parsed.text);

    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const getTickets = async (_: Request, res: Response) => {
  const tickets = await TicketService.getAll();
  res.json(tickets);
};