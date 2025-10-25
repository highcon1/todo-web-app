import React from 'react'
import Button from '../ui/Button'
import { useDispatch } from 'react-redux'
import { addTask } from '../redux/reducers/taskSlice'
import { useState, useEffect } from 'react'

const InputSection = () => {
  const dispatch = useDispatch();
  const [todoText, setTodoText] = useState("");

  const handleAdd = () => {
    if (todoText.trim()) {
      dispatch(addTask(todoText));
      setTodoText("");
    }
  };

   // Handle Enter key to add task
  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleAdd();
  };

    // Focus input on mount
  useEffect(() => {
    document.getElementById("todo-input")?.focus();
  }, []);

  return (
    <div className='todo-input-container'>
        <input 
          onChange={(e) => setTodoText(e.target.value)}
          onKeyDown={handleKeyPress}
          value={todoText}
          type="text" id="todo-input" placeholder='Add a new task...' ariaLabel="Enter a new task" />
        <Button onClick={handleAdd} id="add-button" ariaLabel="Add task">
            <i class="fas fa-plus"></i>
        </Button>
    </div>
  )
}

export default InputSection