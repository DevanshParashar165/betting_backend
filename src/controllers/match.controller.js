import prisma from "../config/prisma.js";


export const createMatch = async (req, res) => {
  try {
    const { teamA, teamB, oddsA, oddsB } = req.body;

    const match = await prisma.match.create({
      data: {
        teamA,
        teamB,
        oddsA,
        oddsB,
        status: "OPEN",
      },
    });

    res.status(201).json(match);
  } catch (error) {
    res.status(500).json({ message: "Failed to create match" });
  }
};



export const closeMatch = async (req, res) => {
  try {
    const { matchId } = req.params;
    const { winner } = req.body;

    const match = await prisma.match.update({
      where: { id: matchId },
      data: { status: "CLOSED", winner },
    });

    res.json(match);
  } catch (err) {
    res.status(500).json({ message: "Error closing match" });
  }
};