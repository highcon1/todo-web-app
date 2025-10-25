import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { selectFilteredTasks, toggleTask, deleteTask } from '../redux/reducers/taskSlice'

const ToDoSection = () => {
  const dispatch = useDispatch();
  const tasks = useSelector(selectFilteredTasks);


  return (
    <div className='todo-container'>
      {tasks.length === 0 ? ("") : (
        tasks.map((todo) => (
          <div className={`todo-item ${todo.completed ? 'completed' : ''}`} key={todo.id} style={{"--rotation": todo.rotation}}>
            <p className="todo-text">{todo.text}</p>
            <div className="todo-actions">
                <button onClick={() => dispatch(toggleTask(todo.id))} className="complete-btn" aria-label={`Mark as ${todo.completed ? 'incomplete' : 'complete'}`}>
                    <i className={`fas ${todo.completed ? 'fa-check-circle' : 'fa-circle'}`}></i>
                </button>
                <button onClick={() => dispatch(deleteTask(todo.id))} className="delete-btn" aria-label="Delete task">
                    <i className="fas fa-trash"></i>
                </button>
            </div>
          </div>)
      ))}
    </div>
  )
}

export default ToDoSection