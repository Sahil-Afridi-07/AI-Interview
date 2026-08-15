import interviewModel from "../models/interview.model.js"
import questionModel from "../models/question.model.js"
import { generateQuestions } from "../utils/ai.js";
import { buildInterviewPrompt } from "../prompts/interview.prompt.js";

export const createInterview=async(req,res)=>{
    try {
        // accessing the data from frontend
        const {role,experience,interviewType,difficulty,numberOfQuestions}=req.body;
        // validation
        if(!role|| experience===undefined || !interviewType|| !difficulty|| !numberOfQuestions){
            return res.status(400).json({
                success:false,
                message:"All fields are required",
            })
        }
        // creating the prompt to give the AI
        const prompt=buildInterviewPrompt({
            role,
            experience,
            interviewType,
            difficulty,
            numberOfQuestions
        })
        // generation question with AI
        const questions=await generateQuestions(prompt)

        // checking question is generated or not
        if(!questions || questions.length===0){
            return res.status(500).json({
                success:false,
                message:"Failed to generate interview questions.",
            })
        }
      
        // creating interview
        const interview=await interviewModel.create({
            user:req.user._id,
            role,
            experience,
            interviewType,
            difficulty,
            numberOfQuestions,
        })
        // preparing question documents
        const questionDocs = questions.map((q) => ({
            interview: interview._id,
            question: q.question,
           
           
        }));


        // save all questions at once
        const savedQuestions=await questionModel.insertMany(questionDocs);
        interview.questions=savedQuestions.map((q)=>q._id);
        await interview.save();
        return res.status(201).json({
            success:true,
            message:"Interview created successfully",
            interviewId:interview._id,
        })

    } catch (error) {
        console.log("Error in Interview Controller",error.message);
        res.status(500).json({
            success:false,
            message:"Internal server error"
        })

    }
}
// getting all the interview
export const getInterviews=async(req,res)=>{
    try {
        const interviews=await interviewModel.find({user:req.user._id}).sort({createdAt:-1})
        res.status(200).json({
            success:true,
            count:interviews.length,
            interviews
        })
    } catch (error) {
        console.log("Error in getInterviews of interview controller")
        res.status(500).json({
            success:false,
            message:"Internal Server Error"
        })
    }
}

// getting single interview by id
export const getInterviewById=async(req,res)=>{
    try {
        const {id}=req.params;
        const interview=await interviewModel.findOne({
            _id:id,
            user:req.user._id,
        }).populate("questions")

        if(!interview){
            return res.status(404).json({
                success:false,
                message:"Interview not found"
            })
        }
        return res.status(200).json({
            success:true,
            interview
        })
    } catch (error) {
        console.log("Error in getInterviewById of interview Controller",error)
        return res.status(500).json({
            success:false,
            message:"Internal server error"
        })
    }
}
// deleting interview
export const deleteInterview=async(req,res)=>{
    try {
        const {id}=req.params;
        const interview=await interviewModel.findOne({
            _id:id,
            user:req.user._id,
        })
        // if interview is not found
        if(!interview){
            return res.status(404).json({
                success:false,
                message:"Interview not found",
            })
        }
        // deleting all questions related to this interview
        await questionModel.deleteMany({
            interview:interview._id,
        })
        // deleting interview
        await interviewModel.findByIdAndDelete(interview._id);
        return res.status(200).json({
            success:true,
            message:"Interview deleted successfully"
        })

    } catch (error) {
        console.log("Error in deleteInterview of interview controller",error)
        return res.status(500).json({
            success:false,
            message:"Internal Server Error"
        })
    }
}
