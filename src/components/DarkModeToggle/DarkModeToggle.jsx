import { useTheme } from '../../context/ThemeContext/ThemeContext'
import './DarkModeToggle.css'

const DarkModeToggle = () => {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      className="dark-mode-toggle"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
    >
      <i className={theme === 'light' ? 'bi bi-moon-stars-fill' : 'bi bi-sun-fill'} />
    </button>
  )
}

export default DarkModeToggle