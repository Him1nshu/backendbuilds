const jwt=require('jsonwebtoken');
const Post=require('../models/post.js');

async function createPost(req,res){
    try {
        const { title, content } = req.body; 
        const token=req.cookies.token;
        if(!token){
            return res.status(401).json({ message: 'Unauthorized' });
        }
        const decoded=jwt.verify(token, process.env.JWT_SECRET);
        const post=await Post.create({ title, content, author: decoded.userId });
        res.status(201).json({ message: 'Post created successfully', post });   
    }
    catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
}

module.exports={createPost};