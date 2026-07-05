import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";


function ChatArea(){

const today = new Date().toISOString().split("T")[0];


const [message,setMessage]=useState("");

const [messages,setMessages]=useState(()=>{

try{

const history =
JSON.parse(localStorage.getItem("chatHistory")) || {};

return history[today] || [
{
sender:"AI",
text:"Hello 👋 I am APEX AI 🤖"
}
];

}
catch{

return [
{
sender:"AI",
text:"Hello 👋 I am APEX AI 🤖"
}
];

}

});


const [loading,setLoading]=useState(false);
const [listening,setListening]=useState(false);



const name =
localStorage.getItem("name") || "User";


const goal =
localStorage.getItem("goal") || "";




// save history safely

useEffect(()=>{


const history =
JSON.parse(localStorage.getItem("chatHistory")) || {};


history[today]=messages;


localStorage.setItem(
"chatHistory",
JSON.stringify(history)
);


},[messages,today]);






// 🎤 VOICE

const startListening=()=>{


const SpeechRecognition =
window.SpeechRecognition ||
window.webkitSpeechRecognition;


if(!SpeechRecognition){

alert("Please open in Chrome");

return;

}



const recognition =
new SpeechRecognition();


recognition.lang="en-US";
recognition.continuous=false;
recognition.interimResults=false;



recognition.onstart=()=>{

setListening(true);

};



recognition.onresult=(event)=>{


const voiceText =
event.results[0][0].transcript;


setMessage(voiceText);


setListening(false);

};



recognition.onerror=()=>{

setListening(false);

};



recognition.onend=()=>{

setListening(false);

};



recognition.start();


};







const clearChat=()=>{


setMessages([

{
sender:"AI",
text:"✨ New conversation started"
}

]);


};










const sendMessage=async()=>{


if(!message.trim())
return;



const userText = message;



setMessages(prev=>[

...prev,

{
sender:"You",
text:userText
}

]);



setMessage("");

setLoading(true);



try{


const userId =
localStorage.getItem("userId") || "default";



// memory

await fetch(

`http://127.0.0.1:8000/save-memory/${userId}/${encodeURIComponent(userText)}`

);






const res =
await fetch(

`http://127.0.0.1:8000/chat/${userId}/${encodeURIComponent(userText)}`

);



const data =
await res.json();



setMessages(prev=>[

...prev,

{

sender:"APEX 🤖",

text:data.response

}

]);




}

catch(error){


console.log(error);


setMessages(prev=>[

...prev,

{

sender:"APEX 🤖",

text:"❌ Backend not connected"

}

]);


}


setLoading(false);



};







const stopVoice=()=>{

window.speechSynthesis.cancel();

};






return(


<div

style={{

flex:1,
padding:"30px",
background:"#111827",
color:"white",
minHeight:"100vh"

}}

>


<div

style={{
display:"flex",
justifyContent:"space-between"
}}

>

<h1>
🌌 APEX AI
</h1>


<button

onClick={clearChat}

style={{

background:"#dc2626",
color:"white",
padding:"10px",
borderRadius:"8px"

}}

>

New Chat

</button>


</div>






<div

style={{

background:"#1f2937",
padding:"15px",
borderRadius:"12px"

}}

>


<h2>

👋 Welcome {name}

</h2>


<p>

<b>Goal:</b> {goal || "Not set"}

</p>


</div>







<div

style={{

background:"#1f2937",
height:"500px",
marginTop:"20px",
padding:"20px",
borderRadius:"16px",
overflowY:"auto"

}}

>


{

messages.map((msg,index)=>(


<div

key={index}

style={{

display:"flex",

justifyContent:
msg.sender==="You"
?
"flex-end"
:
"flex-start",

marginBottom:"15px"

}}

>


<div

style={{

maxWidth:"75%",
padding:"12px",
borderRadius:"12px",

background:
msg.sender==="You"
?
"#2563eb"
:
"#374151"

}}

>


<strong>

{msg.sender}

</strong>


<div style={{marginTop:"8px"}}>


<ReactMarkdown>

{msg.text}

</ReactMarkdown>


</div>



</div>


</div>


))

}




{

loading &&

<p>

🤖 APEX thinking...

</p>

}



</div>









<div

style={{

display:"flex",
gap:"10px",
marginTop:"20px"

}}

>




<input


value={message}


placeholder="Ask APEX anything..."


onChange={(e)=>setMessage(e.target.value)}


onKeyDown={(e)=>{

if(e.key==="Enter")
sendMessage();

}}


style={{

flex:1,
padding:"14px",
borderRadius:"10px",
background:"#374151",
color:"white"

}}


/>







<button

onClick={startListening}

style={{

padding:"14px",
background:"#16a34a",
color:"white",
borderRadius:"10px"

}}

>

{listening?"🎙️":"🎤"}

</button>





<button

onClick={stopVoice}

style={{

padding:"14px",
background:"#dc2626",
color:"white",
borderRadius:"10px"

}}

>

⏹️

</button>






<button

onClick={sendMessage}

style={{

padding:"14px 25px",
background:"#2563eb",
color:"white",
borderRadius:"10px"

}}

>

Send

</button>




</div>





</div>


);


}


export default ChatArea;