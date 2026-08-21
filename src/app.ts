import express, { type Express, type Request, type Response, type NextFunction } from "express";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import dotenv from 'dotenv';
import cors from 'cors'
import cookieParser from "cookie-parser";
import pool from "./db/db.ts";
import { init } from "./db/init.ts";

import authRouter from './auth/routes.ts'
import userRouter from './users/routes.ts'
import productRouter from './products/routes.ts'
import wishListRouter from './whishlist/routes.ts'

dotenv.config()
//acces static files
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const app: Express = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));
app.use(cookieParser())
//cors middleware
app.use(cors(
  {
    origin:"http://localhost:3000",
    credentials: true
  }
))

//Database Connection
pool.connect((err: any, client: any, release: any) => {
  if (err) {
    return console.error('Error acquiring client from Neon pool:', err.stack);
  }
  console.log('Successfully connected to Neon PostgreSQL!');
  release();
});


// app.use((req, res, next) => {
//   console.log(`Incoming Request: ${req.method} ${req.url}`);
//   next();
// });


app.get("/", (req: Request, res: Response, next: Function) => {
  res.send("Hello, World! This is a simple Express server.");
});

app.use('/api/auth', authRouter);
app.use('/api/users', userRouter);
app.use('/api/products', productRouter);
app.use('/api/wishlist', wishListRouter)

const port = process.env.PORT;

const startServer = async () => {
  try {
    // await init();
    app.listen(port, () => {
      console.log(`Server is running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error('Failed to initialize database:', error);
  }
};

startServer();

