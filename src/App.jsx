import React from "react";
import { useState } from "react";
import TodoForm from "./Components/TodoForm";
import TodoList from "./Components/TodoList";
import uselocalstorage from "./Customhooks/uselocalstorage";
function App(index) {
  const [ParmanentTodo, setParmanentTodo] = uselocalstorage("todos" , []);
  const [TempraryTodo, setTempraryTodo] = useState("");

  const [Editingindex, setEditingindex] = useState(true);

  function AddTodo(item, index) {
    if (TempraryTodo.trim() !== "") {
      const updatedTodo = [...ParmanentTodo, TempraryTodo];
      setParmanentTodo(updatedTodo);
      setTempraryTodo("");
    } else {
      alert("Plese Enter a valid Todo");
    }
  }

  function RemoveTodo(index) {
    const UpdatedTodos = ParmanentTodo.filter(
      (item, currentindex) => currentindex !== index,
    );

    setParmanentTodo(UpdatedTodos);
  }

  function SaveTodo(index) {

setEditingindex(()=>!Editingindex);



  }

  return (
    <>
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white p-6 rounded-2xl shadow-lg w-[400px]">
          <h1 className="text-3xl font-bold text-center mb-5 text-gray-800">
            Todo App
          </h1>

          <TodoForm
            AddTodo={AddTodo}
            setTodo={setTempraryTodo}
            Todo={TempraryTodo}
          />
          <TodoList
            RemoveTodo={RemoveTodo}
            PRTodo={ParmanentTodo}
            SaveTodo={SaveTodo}
            Editingindex={Editingindex}
            setEditingindex={setEditingindex}
          />
        </div>
      </div>
    </>
  );
}

export default App;
