import userModel from "../models/user.model.js"
import bycrpt from "bcryptjs"
import generateToken from "../utils/utils.js";
import jwt from "jsonwebtoken"

{/* Signup controller*/}
export const signup=async(req,res)=>{
    const {fullname,email,password}=req.body;
    try {
        if(!fullname||!email||!password){
            return res.status(400).json({message:"All fields are required"})
        }
        if(password.length<6){
            return res.status(400).json({message:"Password must be at least 6 character"})
        }

        const existingUser=await userModel.findOne({
            email
        })
        if(existingUser){
            return res.status(400).json({message:"User already exists"})
        }

        const salt=await bycrpt.genSalt(10)
        const hashedPassword=await bycrpt.hash(password,salt);

        const user=await userModel.create({
            fullname,
            email,
            password:hashedPassword
        })

        if(user){
            generateToken(user._id,res);
            await user.save();
            res.status(201).json({
                _id:user._id,
                fullname:user.fullname,
                email:user.email,
            })
        }else{
            res.status(400).json({message:"Invalid user data"})
        }
        
        
    } catch (error) {
        console.log("Error in auth controller")
        res.status(500).json({
            message:"Internal server error"
        })
    }
}


{/* Login controller*/}
export const login=async (req,res)=>{
    
    const {email,password}=req.body;
    try {
        const user=await userModel.findOne({email})
        if(!user){
            return res.status(400).json("Invalid Credential");
        }
        const isPasswordMatched=await bycrpt.compare(password,user.password)
        if(!isPasswordMatched){
            return res.status(400).json("Invalid Credential");
        }
        generateToken(user._id,res)
        res.status(200).json({
            _id:user._id,
            fullName:user.fullName,
            email:user.email,
        })
    } catch (error) {
        console.log("Error in login controller",error.message);
        return res.status(500).json("Internal Server error")
    }
}

{/* logout controller*/}

export const logout= (req,res)=>{
    try{
        res.cookie("token","",{maxAge:0})
        res.status(200).json({message:"Logged out successfully"})
    }catch{
        console.log("Error in logout controller",error.message);
        return res.status(500).json("Internal server error");
    }
}


{/* check controller*/}
export const checkAuth = async (req, res) => {
  try {
    res.status(200).json(req.user);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};