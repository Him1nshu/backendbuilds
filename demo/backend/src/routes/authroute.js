const express=require('express');
const router=express.Router();
const authcontroller=require('../controllers/authcontrol.js');

router.post('/register', authcontroller.registerUser);

module.exports=router;