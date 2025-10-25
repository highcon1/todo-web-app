import React from 'react'
import HomePage from './components/page/HomePage'
import { useSelector } from 'react-redux'
import { useEffect } from 'react'


const App = () => {
  const darkMode = useSelector((state) => state.theme.darkMode);

  //check the local storage for the saved theme and set it to the state
  useEffect(() => {
    if (darkMode) document.body.classList.add("dark-theme");
    else document.body.classList.remove("dark-theme");
  }, [darkMode]);

  return (
    <>
      <HomePage />
    </>
  )
}

export default App