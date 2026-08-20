import { ArrowDownRight, Menu, Moon, Sun, X } from "lucide-react";
import { NAVIGATION_ITEMS } from "../../constants/navigation";

export default function Header({ isDarkTheme, isMenuOpen, onNavigate, onToggleMenu, onToggleTheme }) {
  return (
    <header className="nav-shell">
      <nav className="navbar" aria-label="Main navigation">
        <button className="brand" onClick={() => onNavigate("home")} aria-label="Back to home">
          ANSH<i />
        </button>
        <div className="nav-links">
          {NAVIGATION_ITEMS.map(({ id, label }) => <button key={id} onClick={() => onNavigate(id)}>{label}</button>)}
        </div>
        <div className="nav-actions">
          <button className="theme-toggle" onClick={onToggleTheme} aria-label="Toggle color theme">
            {isDarkTheme ? <Sun size={17} /> : <Moon size={17} />}<span>{isDarkTheme ? "Light" : "Dark"}</span>
          </button>
          <button className="menu-button" onClick={onToggleMenu} aria-label="Toggle navigation menu">
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {isMenuOpen && <div className="mobile-menu">
        {NAVIGATION_ITEMS.map(({ id, label }) => <button key={id} onClick={() => onNavigate(id)}>{label}<ArrowDownRight size={17} /></button>)}
      </div>}
    </header>
  );
}
