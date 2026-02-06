import express from 'express';
import connectDB from './db/connectDB.js';
import ratelimit from 'express-rate-limit';

const app = express();

// this is for rate limiting 
const limiter = ratelimit({
    windowMs: 1 * 60 * 1000, 
    max: 100, 
    message: 'Too many requests from this IP, please try again after 15 minutes'
});

app.use(express.json());
app.use(limiter);



app.listen(3000,async()=>{
    await connectDB();
    console.log("server is running on port 3000");
})