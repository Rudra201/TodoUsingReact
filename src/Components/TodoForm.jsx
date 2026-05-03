import React from "react";
import Todoitems from "./Todoitems";

function TodoForm({ AddTodo, setTodo, Todo }) {
  function handlehange(e) {
    setTodo(e.target.value);
  }

  return (
    <>
      <input
        type="text"
        name=""
        id=""
        value={Todo}
        onChange={handlehange}
       className="border border-gray-300 rounded-lg px-4 py-2 w-full outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button onClick={AddTodo} className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-all duration-200 mt-3 w-full">Add Task</button>
    </>
  );
}

export default TodoForm;
