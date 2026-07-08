import React from "react";


function ChatHistory({ 
 chats,
 currentChat,
 setCurrentChat,
 newChat,
 deleteChat
}){


return (

<div
style={{
width:"250px",
background:"#111827",
color:"white",
padding:"15px",
height:"100vh",
overflowY:"auto"
}}
>


<button

onClick={newChat}

style={{
width:"100%",
padding:"10px",
marginBottom:"20px",
background:"#2563eb",
color:"white",
borderRadius:"8px",
cursor:"pointer"
}}

>
➕ New Chat
</button>



<h3>
💬 Chats
</h3>


{
chats.map(chat=>(

<div

key={chat.id}

style={{

background:
currentChat===chat.id
?"#374151"
:"#1f2937",

padding:"10px",

borderRadius:"8px",

marginBottom:"10px",

cursor:"pointer"

}}

>


<div

onClick={()=>setCurrentChat(chat.id)}

>

{chat.title}

</div>


<button

onClick={()=>deleteChat(chat.id)}

style={{

marginTop:"8px",

background:"#dc2626",

color:"white"    

}}

>
🗑️
</button>


</div>


))
}


</div>

)

}

export default ChatHistory;