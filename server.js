import express from 'express';
import dotenv from "dotenv";
import commentRoutes from './routes/commentRoutes.js';
import postRoutes from './routes/postRoutes.js';
import authRouter from "./routes/authRoutes.js"
import connectdb from "./configs/config.js"
dotenv.config();
connectdb();
const app=express();
const port=process.env.PORT;
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use('/api/posts',postRoutes);
app.use('/api/auth', authRouter);
app.use('/api/comments', commentRoutes);
app.listen(port,()=>{
    console.log(`Server is running ${port}`)
})
