import prisma from "../config/prisma.js";


export const placeBet = async (req, res) => {
  try {
    const userId = req.user.id; 
    const { matchId, amount, prediction } = req.body;

    if (!matchId || !amount || !prediction) {
      return res.status(400).json({ message: "Missing fields" });
    }

    // check wallet balance
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (user.balance < amount) {
      return res.status(400).json({ message: "Insufficient balance" });
    }

    // create bet
    const bet = await prisma.bet.create({
      data: {
        userId,
        matchId,
        amount,
        prediction,
        status: "PENDING",
      },
    });

    // deduct balance
    await prisma.user.update({
      where: { id: userId },
      data: { balance: { decrement: amount } },
    });

    res.status(201).json({
      success: true,
      bet,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to place bet" });
  }
};


export const getMyBets = async (req, res) => {
  try {
    const userId = req.user.id;

    const bets = await prisma.bet.findMany({
      where: { userId },
      include: { match: true },
      orderBy: { createdAt: "desc" },
    });

    res.json(bets);
  } catch (err) {
    res.status(500).json({ message: "Error fetching bets" });
  }
};