import express from "express"
import {getQuestionById,getQuestionsByInterview} from "../controller/question.controller.js"
import authMiddleware from "../middleware/auth.middleware.js";
 
const router=express.Router();

router.get('/:id',authMiddleware,getQuestionById)
router.get(
  "/interview/:interviewId",
  authMiddleware,
  getQuestionsByInterview
);


export default router;