const cors = require('cors');
const express = require('express');
const cookieParser = require('cookie-parser')
const router = require('../src/route/auth.route')
const userRouter = require('../src/route/userRoutes')
const swapRouter = require('../src/route/swapRequest')
const messageRouter = require('../src/route/messageRoute');
const connectDB = require('./db/db')

const app = express();
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      process.env.FRONTEND_URL,
      "https://skillswapfrontend-three.vercel.app",
    ].filter(Boolean),
    credentials: true,
  })
);

app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error("DB connection error:", err.message);
    return res.status(500).json({ message: "Database connection failed" });
  }
});

app.use(express.json());
app.use(cookieParser())

app.use('/api/auth', router)
app.use('/api/user', userRouter)
app.use('/api/swap', swapRouter)
app.use('/api/message', messageRouter)




module.exports = app;