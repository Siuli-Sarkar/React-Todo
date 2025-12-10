import { useState } from "react";

function Home(){
    const [work,setwork]=useState([]);
    const[input,setinput]=useState("");
    const[editindex,seteditindex]=useState(null);
  function addwork(){

    if(editindex!==null){
        const update=(work.map((item,i)=>i===editindex?input:item));
        setwork(update)
        seteditindex(null);
    }
    else{
         setwork([...work,input]);
    }
   
    setinput("")
  }

  function deletework(index){
    alert("are you sure to delete")
    setwork(work.filter((item,i)=>i!==index))
  }
function editework(index){

    setinput(work[index]);
    seteditindex(index);
   

}
    return(
        <div>
         <h1>Todo app</h1>
         <input type="text" value={input}
          onChange={(event)=>setinput(event.target.value)} placeholder="enter your daily work"></input> 
        
         <button onClick={addwork} style={{backgroundColor:"blue", color:"white"}}> {editindex !== null ? "Update" : "Add"}</button>
         <h1>your Daily work<br /></h1>
         {
            work.map((item,index)=>(
                <h2 key={index}>{item}
                <button style={{backgroundColor:"red", color:"white" }} onClick={()=>deletework(index)}>Delete</button>
               
                 <button style={{backgroundColor:"green", color:"white" }} onClick={()=>editework(index)}>Update</button>
                
                </h2>
                
            ))
         }
        </div>
    )
}

export default Home;