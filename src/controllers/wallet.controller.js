import prisma from "../config/prisma.js";


export const getBalance = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { balance: true },
    });

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Error fetching balance" });
  }
};



export const addBalance = async (req, res) => {
  try {
    const userId = req.user.id;
    const { amount } = req.body;

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        balance: { increment: amount },
      },
    });

    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: "Error updating balance" });
  }
};