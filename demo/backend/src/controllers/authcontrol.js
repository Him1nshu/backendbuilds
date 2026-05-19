
const User =require('../models/user.js');
const jwt=require('jsonwebtoken');  

async function registerUser(req,res){
    try {
        const { username, email, password } = req.body; 
        const user=await User.create({ username, email, password });
        const token=jwt.sign({ userId: user._id }, process.env.JWT_SECRET);
        res.cookie('token', token);
        res.status(201).json({ message: 'User registered successfully', user, token });

    }
    catch (error) {
        res.status(500).json({ message: 'Server error' });
    }   
}

module.exports={registerUser};