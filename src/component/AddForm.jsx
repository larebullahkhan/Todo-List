import { useState } from "react"

import { useDispatch } from "react-redux";

import { addTodo } from "../features/todo/todoSlice"

export default function AddForm(){
      const dispatch = useDispatch();
 const [task,setTask]=useState("");
const handleSubmit=(evt)=>{
    evt.preventDefault();
   dispatch(addTodo(task));
  setTask(""); 
}
  return (
<>
<form onSubmit={handleSubmit}>
<input type="text"    value={task} onChange={(e)=> setTask(e.target.value)}/>
<button>Add Task</button>
  </form>
</>
  )
}  