import { z } from "zod";

export const ticketSchema = z.object({
  text: z.string().min(5, "Ticket must be at least 5 characters")
});