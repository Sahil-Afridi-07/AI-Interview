import mongoose from "mongoose";

const questionSchema=new mongoose.Schema({
    interview:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Interview",
        required:true,
    },
    question:{
        type:String,
        required:true,
        trim:true,
    },
    answer:{
        type:String,
        default:"",
    },
    aiFeedback:{
        type:String,
        default:"",
    },
    score:{
        type:Number,
        min:0,
        max:10,
        default:0,
    },
},{timestamps:true}
)

const questionModel=mongoose.model("Question",questionSchema);
export default questionModel;