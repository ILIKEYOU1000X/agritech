import express from 'express';import cors from 'cors';import dotenv from 'dotenv';
import connectDB from './db/config.js';import routes from './routes/index.js';
dotenv.config();const app=express();app.use(cors());app.use(express.json());
app.use('/api',routes);
const PORT=process.env.PORT||6001;
connectDB().then(()=>app.listen(PORT,()=>console.log(`Running @ ${PORT}`))).catch(e=>console.log('Error: ',e));
