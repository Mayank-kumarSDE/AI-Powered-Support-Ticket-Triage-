import { TicketAnalyzer } from "./analyzer.service";
import { TicketRepository } from "../repositories/ticket.repository";

const analyzer = new TicketAnalyzer();

export const TicketService = {
  analyzeAndSave: async (text: string) => {
    const result = analyzer.analyze(text);

    const ticket = await TicketRepository.create({
      text,
      category: result.category,
      isUrgent: result.isUrgent,
      priority: result.priority,
      confidence: result.confidence,
      signals: JSON.stringify(result.signals)
    });

    return ticket;
  },

  getAll: async () => {
    return TicketRepository.findAll();
  }
};