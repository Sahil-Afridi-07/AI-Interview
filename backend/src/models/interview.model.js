import mongoose from "mongoose";

const interviewSchema=new mongoose.Schema({
     user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    role:{
        type:String,
        required:true,
        trim:true,
    },
    experience:{
        type:Number,
        required:true,
        min:0,
    },
    interviewType:{
        type:String,
        required:true,
        enum:["MERN","DSA","HR","System design","Behavioral"],
    },
    difficulty:{
        type:String,
        required:true,
        enum:["Easy","Medium","Hard"],
    },
    numberOfQuestions:{
        type:Number,
        required:true,
        min:1,
        max:20,
    },
    status:{
        type:String,
        enum:["Pending","In Progress","Completed"],
        default:"Pending",
    },
    questions:[
        {
            type: mongoose.Schema.Types.ObjectId,
            ref:"Question",
        }
    ]
},
    {timestamps:true},
)

const interviewModel=mongoose.model("Interview",interviewSchema);

export default interviewModel;