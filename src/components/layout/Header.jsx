import React from 'react'
import Button from '../ui/Button'
import { useDispatch, useSelector } from 'react-redux'
import { toggleTheme } from '../redux/reducers/themeSlice';

const Header = () => {
  const dispatch = useDispatch();
  const darkMode = useSelector((state) => state.theme.darkMode);

  return (
    <header>
        <h1>My To-Dos <span class="sparkle">💫</span></h1>
        <div className="theme-toggle">
            <Button onClick={() => dispatch(toggleTheme())} id="theme-toggle-btn" ariaLabel="Toggle dark mode">
                {!darkMode ? (<i class="fas fa-moon"></i>) :
                (<i class="fas fa-sun"></i>)}
            </Button>
        </div>
    </header>
  )
}

export default Header