import { useState, useEffect } from "react";


function Sidebar({ setActivePage }) {


const [history,setHistory] = useState([]);
const today = new Date().toISOString().split("T")[0];



useEffect(()=>{

  const saved =
  JSON.parse(localStorage.getItem("chatHistory")) || {};
  
  
  let allChats=[];
  
  
  Object.keys(saved).forEach(date=>{
  
  
  // safety check
  if(!Array.isArray(saved[date])){
      return;
  }
  
  
  saved[date].forEach(msg=>{
  
  
  if(msg.sender==="You"){
  
  
  allChats.push({
  
  text:msg.text,
  date:date,
  chat:saved[date]
  
  });
  
  
  }
  
  
  });
  
  
  });
  
  
  setHistory(allChats);
  
  
  },[]);





return (

<div

style={{

width:"260px",
background:"#0f172a",
color:"white",
padding:"25px",
minHeight:"100vh",
borderRight:"1px solid #334155"

}}

>



<h2
style={{
marginBottom:"40px",
fontSize:"24px",
fontWeight:"700"
}}
>
🌌 APEX AI
</h2>





<div onClick={()=>setActivePage("profile")} style={menuStyle}>
👤 Profile
</div>



<div onClick={()=>setActivePage("chat")} style={menuStyle}>
💬 Chat
</div>






<hr
style={{
margin:"20px 0",
borderColor:"#334155"
}}
/>





<h3>
🕘 Chat History
</h3>




<div
style={{
maxHeight:"250px",
overflowY:"auto"
}}
>



{

history.map((item,index)=>(

  <div
  
  key={index}
  
  onClick={()=>{
  
  
  localStorage.setItem(
  "selectedChat",
  JSON.stringify(item.chat)
  );
  
  
  setActivePage("chat");
  
  
  }}
  
  style={{
  background:"#1e293b",
  padding:"10px",
  marginBottom:"10px",
  borderRadius:"8px",
  cursor:"pointer",
  fontSize:"13px"
  }}
  
  >
  
  💬 {item.text.slice(0,30)}...
  
  </div>
  
  ))

}



{
history.length===0 &&

<p style={{fontSize:"13px"}}>
No chats yet
</p>

}



</div>






<div onClick={()=>setActivePage("pdf")} style={menuStyle}>
📄 PDF Upload
</div>



<div onClick={()=>setActivePage("notes")} style={menuStyle}>
📚 Notes
</div>



<div onClick={()=>setActivePage("voice")} style={menuStyle}>
🎙️ APEX Voice
</div>



<div onClick={()=>setActivePage("roadmap")} style={menuStyle}>
🛣️ Roadmap
</div>



<div onClick={()=>setActivePage("memory")} style={menuStyle}>
🧠 Memory
</div>



<div onClick={()=>setActivePage("settings")} style={menuStyle}>
⚙️ Settings
</div>



</div>

);

}





const menuStyle={

marginBottom:"25px",
cursor:"pointer",
padding:"10px",
borderRadius:"8px"

};



export default Sidebar;