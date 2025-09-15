import express from "express";
import { PrismaClient } from "@prisma/client";


const router = express.Router();
const prisma = new PrismaClient();

// Create Poll
router.post("/", async (req, res) => {
  const { question, creatorId, options , isPublished } = req.body; // options = ["Option 1", "Option 2"]
  try {
    const poll = await prisma.poll.create({
      data: {
        question,
        creatorId,
        isPublished, 
        options: {
          create: options.map((text) => ({ text })),
        },
      },
      include: { options: true },
    });
    res.json(poll);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all polls
router.get("/", async (req, res) => {
  try {
    const polls = await prisma.poll.findMany({ include: { options: true } });
    res.json(polls);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// Get single poll by ID with options and vote counts
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const poll = await prisma.poll.findUnique({
      where: { id: parseInt(id) },
      include: {
        options: {
          include: {
            votes: true, // include votes to count them
          },
        },
      },
    });

    if (!poll) return res.status(404).json({ error: "Poll not found" });

    // Map options with vote counts
    const optionsWithVotes = poll.options.map(option => ({
      id: option.id,
      text: option.text,
      votes: option.votes.length
    }));

    res.json({
      id: poll.id,
      question: poll.question,
      isPublished: poll.isPublished,
      options: optionsWithVotes,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update poll (e.g., publish)
router.patch("/:id", async (req, res) => {
  const { id } = req.params;
  const { isPublished } = req.body; // jo bhi field update karna ho

  try {
    const poll = await prisma.poll.update({
      where: { id: parseInt(id) },
      data: { isPublished },
    });
    res.json(poll);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});



export default router;
