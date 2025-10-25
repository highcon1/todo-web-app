import React from 'react'
import Button from '../ui/Button'
import { useDispatch } from 'react-redux';
import { clearCompleted } from '../redux/reducers/taskSlice';

const ActionSection = () => {
  const dispatch = useDispatch();

  return (
    <div className='actions-container'>
        <Button onClick={() => dispatch(clearCompleted())} id="clear-completed-btn" >Clear Completed</Button>
    </div>
  )
}

export default ActionSection