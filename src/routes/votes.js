import express from "express";
import { PrismaClient } from "@prisma/client";
import { getIO } from "../socket.js";

const router = express.Router();
const prisma = new PrismaClient();

// Submit vote
router.post("/", async (req, res) => {
  const { userId, pollOptionId } = req.body;

  try {
    // Create vote
    const vote = await prisma.vote.create({
      data: { userId, pollOptionId },
    });

    // io instance yaha le lo, route handler ke andar
    const io = getIO();
    if (io) {
      const pollOption = await prisma.pollOption.findUnique({
        where: { id: pollOptionId },
        include: { votes: true },
      });

      io.emit("voteUpdate", { pollOptionId, votes: pollOption.votes.length });
    }

    res.json(vote);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
