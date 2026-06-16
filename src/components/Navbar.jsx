import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

export const Navbar = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <nav>
      <div>
        <div>
          <h1 className="navbar-title">API Dashboard</h1>
          <h1 className="developer-name">Rafay Siddiqui</h1>
          
          <button
            onClick={toggleTheme}
            className="theme-toggle"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
};
