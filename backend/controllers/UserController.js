// this is the controller for user related operations like registration, login, etc.
import User from '../modules/userModel.js';
import jwt from 'jsonwebtoken'; 
import crypto from 'crypto';


// login user
const login = async (req,res,next) => {
    try{
        const {email,password} = req.body; // if we can change from email and password to username and password and to do that just replace the email to username
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message: "Invalid email or password"});
        }
        const isMatch = await user.comparePassword(password);   
        if(!isMatch){
            return res.status(400).json({message: "Invalid email or password"});
        }
        } catch(error){
        console.error("Error", error);
        res.status(500).json({message: "Server error"});
    }
    }
    

// register user

const register = async (req,res,next) => {
    try {
        const {name,email,password} = req.body;
        const  userchecker = await User.findOne({email});
        if(userchecker){
            return res.status(400).json({message: "User already exists"});
        }
        const user = await User.create({name,email,password});
        res.status(201).json({message: "User registered successfully", user});
    } catch (error) {
        console.error("Error", error);
        res.status(500).json({message: "Server error"});
    }
}


const forgotPassword = async (req,res,next) => {
    // atm this shall be a placeholder function for forgot password functionality which will be implemented in the future when we will implement the email service and password reset functionality
}

module.exports = {
    login,
    register
}