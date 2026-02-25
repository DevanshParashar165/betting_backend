import express, { urlencoded } from "express";
import cors from 'cors'

import authRoutes from "./routes/auth.route.js";
import betRoutes from "./routes/bet.route.js";
import matchRoutes from "./routes/match.route.js";
import walletRoutes from "./routes/wallet.route.js";
import cookieParser from "cookie-parser";

import errorHandler from "./middlewares/error.middleware.js";
import notFound from "./middlewares/notfound.middleware.js";
import morgan from "morgan";

const app = express();

app.use(express.json());
app.use(urlencoded({limit : '16kb'}))
app.use(cors({
  origin : '*',
  credentials : true
}))
app.use(cookieParser())
app.use(morgan())

app.use("/api/auth", authRoutes);
app.use("/api/bets", betRoutes);
app.use("/api/matches", matchRoutes);
app.use("/api/wallet", walletRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;