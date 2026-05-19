const express=require('express');
const cookieParser=require('cookie-parser');
const app=express();
const authRoute=require('./routes/authroute.js');
const musicRoute=require('./routes/musicroute.js');

app.use(express.json());
app.use(cookieParser());
app.use('/api/auth',authRoute);
app.use('/api/music',musicRoute);

module.exports=app;