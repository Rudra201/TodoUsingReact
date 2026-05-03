import React from "react";
import Todoitems from "./Todoitems";

function TodoList({ RemoveTodo, PRTodo ,SaveTodo , Editingindex , setEditingindex}) {
  return <Todoitems RemoveTodo={RemoveTodo} todoData={PRTodo} SaveTodo ={SaveTodo}  Editingindex={Editingindex}  setEditingindex={setEditingindex}/>;
}

export default TodoList;
