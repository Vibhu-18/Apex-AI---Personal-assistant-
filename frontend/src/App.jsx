import { useState } from "react";

import Sidebar from "./components/Sidebar";
import ChatArea from "./components/ChatArea";
import PDFUpload from "./components/PDFUpload";
import RoadmapGenerator from "./components/RoadmapGenerator";
import Memory from "./components/Memory";
import VoiceInput from "./components/VoiceInput";
import Settings from "./components/Settings";
import Profile from "./components/Profile";
import Notes from "./components/Notes";


function App() {

  const [activePage, setActivePage] = useState("chat");
  
  const [selectedChat,setSelectedChat] = useState(null);


  return (

    <div
      style={{
        display:"flex",
        minHeight:"100vh",
        background:"#0f172a",
        color:"white"
      }}
    >


      <Sidebar 
        setActivePage={setActivePage}
      />



      {activePage==="chat" &&

        <ChatArea 
          setActivePage={setActivePage}
        />

      }



      {activePage==="pdf" &&

        <PDFUpload/>

      }



      {activePage==="roadmap" &&

        <RoadmapGenerator/>

      }



      {activePage==="memory" &&

        <Memory/>

      }



      {activePage==="voice" &&

        <VoiceInput/>

      }



      {activePage==="settings" &&

        <Settings/>

      }



      {activePage==="profile" &&

        <Profile/>

      }



      {activePage==="notes" &&

        <Notes/>

      }



    </div>

  );
}


export default App;