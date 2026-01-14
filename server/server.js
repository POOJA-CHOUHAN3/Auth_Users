import dotenv from "dotenv";
dotenv.config()
import express from 'express';
import connectDB from './config/db.js'
import authRoutes from './routes/auth.routes.js'
const app = express();

const port = process.env.PORT || 5000;

app.get('/',(req,res)=>{
    res.send(" welcome to server")
})

app.use(express.json())
app.use('/auth',authRoutes)

connectDB();

app.listen(port,()=>{
    console.log(`server running on port http://localhost:${port}`);
})