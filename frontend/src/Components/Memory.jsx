import { useEffect, useState } from "react";


function Memory() {

  const [memory, setMemory] = useState([]);


  useEffect(() => {

    loadMemory();

  }, []);



  const loadMemory = async () => {

    const name = localStorage.getItem("name") || "user";

    const userId = name.toLowerCase();


    try {

      const res = await fetch(
        `http://127.0.0.1:8000/memory/${userId}`
      );


      const data = await res.json();


      setMemory(data.memory || []);


    } catch(error){

      console.log(error);

    }

  };



  return (

    <div
      style={{
        padding:"30px",
        color:"white",
        width:"100%"
      }}
    >

      <h1>🧠 Memory</h1>


      <h3>
        AI remembers:
      </h3>



      {
        memory.length === 0 ?

        (
          <p>
            No memories saved yet.
            Save your profile first.
          </p>
        )

        :

        memory.map((item,index)=>(

          <div
            key={index}
            style={{
              background:"#1f2937",
              padding:"15px",
              marginBottom:"10px",
              borderRadius:"10px"
            }}
          >

            {item}

          </div>

        ))

      }



    </div>

  );
}


export default Memory;