import { useState } from "react";
import ReactMarkdown from "react-markdown";

function Notes(){

const [file,setFile] = useState(null);
const [notes,setNotes] = useState("");
const [loading,setLoading] = useState(false);
const [uploaded,setUploaded] = useState(false);


const uploadPDF = async()=>{

if(!file){
alert("Select PDF first");
return;
}


const formData = new FormData();

formData.append("file",file);


const res = await fetch(
"http://127.0.0.1:8000/upload-pdf",
{
method:"POST",
body:formData
}
);


const data = await res.json();

setUploaded(true);

alert("PDF Uploaded Successfully ✅");

};



const generateNotes = async()=>{


if(!uploaded){
alert("Upload PDF first");
return;
}


setLoading(true);


const res = await fetch(
"http://127.0.0.1:8000/generate-notes"
);


const data = await res.json();


setNotes(data.response);


setLoading(false);


};



return(

<div
style={{
padding:"30px",
width:"100%",
background:"#111827",
color:"white",
minHeight:"100vh"
}}
>


<h1>📚 AI Notes Generator</h1>


<input
type="file"
accept=".pdf"
onChange={(e)=>setFile(e.target.files[0])}
/>


<button
onClick={uploadPDF}
style={{
marginLeft:"10px",
padding:"10px"
}}
>

Upload PDF

</button>



<br/><br/>



<button
onClick={generateNotes}
style={{
padding:"12px",
cursor:"pointer"
}}
>

Generate Notes 🚀

</button>



{
loading &&
<p>
🤖 Creating notes...
</p>
}



<div

style={{
marginTop:"20px",
background:"#1f2937",
padding:"25px",
borderRadius:"15px",
lineHeight:"1.8",
fontSize:"16px",
whiteSpace:"normal",
overflowWrap:"break-word"
}}

>

<ReactMarkdown>

{notes}

</ReactMarkdown>


</div>


</div>


)

}


export default Notes;