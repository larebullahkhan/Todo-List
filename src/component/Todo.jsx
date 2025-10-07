import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";

import { deleteTodo} from "../features/todo/todoSlice";
import { marksAsDone } from "../features/todo/todoSlice";
import AddForm from "./AddForm";
export default function Todo(){
   const todos= useSelector((state)=> state.todos);
     const dispatch = useDispatch();
     let handledelete=(id)=>{
    dispatch(deleteTodo(id))
     }
     let handleMarkAsDone=(id)=>{
      console.log("Clicked ID:", id);
        dispatch(marksAsDone(id));
}
     
    return(
        <>
        <div className="todo-container">
        <h3>Todos List App </h3>
          <AddForm></AddForm>

        <ul>
            {todos.map((todo)=> <li key={todo.id}> <span
  style={{
    textDecoration: todo.isDone ? "line-through" : "none",
  }}
>
  {todo.task}
</span>

 &nbsp; 
 <button onClick={()=>handledelete(todo.id)}>Delete</button>
  <button onClick={() => handleMarkAsDone(todo.id)}  
  style={{backgroundColor: todo.isDone ? "lightgreen" : "transparent"}} >
    {todo.isDone ? "Done" : "Mark As Done"}  
    </button>

  </li>)}

          
      </ul>
      </div>
        </>
    )
}
