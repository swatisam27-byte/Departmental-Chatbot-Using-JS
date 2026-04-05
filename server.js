const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// API KEY FROM OPENROUTER
const API_KEY = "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";

app.post("/chat", async (req, res) => {

const userMessage = req.body.message.toLowerCase();


// -------------------------
// FIXED DEPARTMENT ANSWERS
// -------------------------

if(userMessage.includes("hod")){
return res.json({
reply:"The HOD of the CSE department is Dr. Lalit Damahe Sirs."
});
}

if(userMessage.includes("ai lab")){
return res.json({
reply:"The AI Lab is located on the 2nd floor of the CSE department."
});
}

if(userMessage.includes("m23")){
return res.json({
reply:"Classroom M23 is located on the 3rd floor, second room of the CSE department."
});
}

if(userMessage.includes("faculty of cse")){
return res.json({
reply:"There are 34 faculties in cse department excluding HOD."
});
}


// -------------------------
// AI RESPONSE FOR OTHER QUESTIONS
// -------------------------

try{

const response = await axios.post(
"https://openrouter.ai/api/v1/chat/completions",
{
model:"openai/gpt-3.5-turbo",
messages:[
{
role:"system",
content:`
You are a chatbot for the Computer Science and Engineering department of
YCCE (Yeshwantrao Chavan College of Engineering).

Help students with questions about classrooms, labs, faculty, and department information.

Department information:
- The CSE department is located on the 3rd floor.
- AI Lab is on the 2nd floor.
- Classroom M23 is on the 3rd floor second room.
- The department office is on the 3rd floor.
- There are 34 faculties in the department excluding HOD. 

Answer politely and clearly.
`
},
{role:"user",content:userMessage}
]
},
{
headers:{
Authorization:`Bearer ${API_KEY}`,
"Content-Type":"application/json"
}
}
);

res.json({
reply:response.data.choices[0].message.content
});

}catch(error){

console.log(error);

res.json({
reply:"Sorry, I couldn't connect to the AI service right now."
});

}

});

app.listen(3000,()=>{
console.log("Server running on port 3000");
});
