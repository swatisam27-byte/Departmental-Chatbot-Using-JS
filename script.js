function sendMessage(){

let input = document.getElementById("user-input");
let message = input.value;

if(message.trim() === "") return;

let chatBox = document.getElementById("chat-box");

// user message
let userDiv = document.createElement("div");
userDiv.className = "user-message";
userDiv.innerText = message;
chatBox.appendChild(userDiv);

// bot reply
let botDiv = document.createElement("div");
botDiv.className = "bot-message";

let reply = getBotReply(message);
botDiv.innerText = reply;

chatBox.appendChild(botDiv);

input.value="";
chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotReply(msg){

msg = msg.toLowerCase();

if(msg.includes("m3"))
return " The Class is on the third floor in the CSE department.";

if(msg.includes("m2"))
return " The Class is on the second floor in the CSE department.";

if(msg.includes("aiml"))
return " The  AIML Classes are on the third floor in the CSE department.";

if(msg.includes("faculty"))
return " There are 34 Faculties in the CSE Department excluding HOD.";

if(msg.includes("clubs"))
return " There are 2 important clubs in the CSE Department - ACM and COSMOS.";

if(msg.includes("2nd year cse"))
return " The Class of 2nd year CSE students are on the second floor in the CSE department.";

if(msg.includes("hod"))
return "The HOD of CSE Department is Dr. Lalit Damahe Sir and the office is located on the 1st floor of the CSE department.";

if(msg.includes("lab"))
return "CSE labs are located on the ground floor and 1st floor.";

return "Sorry, I didn't understand. Please ask another question.";
}