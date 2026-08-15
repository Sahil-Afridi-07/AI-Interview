import questionModel from "../models/question.model.js"
import mongoose from "mongoose";
export const getQuestionById=async(req,res)=>{
    try {
        const {id}=req.params;

        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({
                success:false,
                message:"Invalid Question Id"
            })
        }
        const question=await questionModel.findById(id);
        if(!question){
            return res.status(404).json({
                success:false,
                message:"question not found",
            })
        }
        
        return res.status(200).json({
            success:true,
            question
        })
    } catch (error) {
        console.log("Error in question controller-getQuestionById",error)
        return res.status(500).json({
            success:false,
            message:"Internal Server Error",
        })
    }
}

export const getQuestionsByInterview=async(req,res)=>{
    try {
        
    } catch (error) {
        
    }
}