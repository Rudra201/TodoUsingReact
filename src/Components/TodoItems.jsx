import React from "react";
import { useState } from "react";
function Todoitems({
  todoData,
  RemoveTodo,
  SaveTodo,
  Editingindex,
  setEditingindex,
}) {
  function handledblclick(index, item, e) {
    setEditingindex(index);
    const [EditedText, setEditedtext] = useState(item);
    setEditedtext(e.target.value);
  }

  return (
    <>
      {todoData.map((item, index, EditedText) => (
        <p
          onDoubleClick={() => handledblclick(index, item)}
          key={index}
          className="flex items-center justify-between bg-gray-100 px-4 py-3 rounded-lg mt-3"
        >
          {Editingindex === index ? (
            <input type="text" value={EditedText}></input>
          ) : (
            item
          )}
          {Editingindex === index ? (
            <button
              onClick={() => SaveTodo(index)}
              className="bg-blue-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition-all duration-200"
            >
              Save
            </button>
          ) : (
            <button
              onClick={() => RemoveTodo(index)}
              className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition-all duration-200"
            >
              Remove
            </button>
          )}
        </p>
      ))}
    </>
  );
}

export default Todoitems;
