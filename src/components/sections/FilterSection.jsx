import React from 'react'
import Button from '../ui/Button'
import { useDispatch, useSelector } from 'react-redux'
import { setFilter, selectFilter } from '../redux/reducers/taskSlice'

const FilterSection = () => {
  const dispatch = useDispatch();
  const dataFilter = useSelector(selectFilter);

  return (
    <div className='filter-container'>
        <Button onClick={() => dispatch(setFilter("all"))} className={`filter-btn ${dataFilter === "all" ? "active" : ""}`}>All Tasks</Button>
        <Button onClick={() => dispatch(setFilter("active"))}className={`filter-btn ${dataFilter === "active" ? "active" : ""}`}>Active</Button>
        <Button onClick={() => dispatch(setFilter("completed"))}className={`filter-btn ${dataFilter === "completed" ? "active" : ""}`}>Completed</Button>
    </div>
  )
}

export default FilterSection