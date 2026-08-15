export function buildInterviewPrompt(data){
    return `
        you are an expret software interviewer.
        Generate exactly ${data.numberOfQuestions} interview questions.

        Role:${data.role}
        Experience:${data.experience}
        Difficulty:${data.difficulty}
        InterviewType:${data.interviewType}

        Return only valid JSON
        [
            {
                "question": "",
                "answer": "",
                "difficulty": "",
                "topic": ""
            }
        ]
    `
}