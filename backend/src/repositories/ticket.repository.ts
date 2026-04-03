import { prisma } from "../../prisma/client";

export const TicketRepository = {
  create: (data: any) => prisma.ticket.create({ data }),
  findAll: () =>
    prisma.ticket.findMany({
      orderBy: { createdAt: "desc" }
    })
};