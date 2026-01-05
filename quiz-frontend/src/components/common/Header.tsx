import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  
  // TODO: Replace with actual auth state
  const isAuthenticated = false;
  const user = { name: 'Cong Dinh', avatar: '/assets/img/teams/team-1.png' };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleUserDropdown = () => {
    setIsUserDropdownOpen(!isUserDropdownOpen);
  };

  return (
    <header className="navbar">
      <div className="container-custom navbar-container">
        <Link to="/" className="navbar-logo">
          <img src="/assets/icons/logo.png" alt="Quiz Logo" />
          <span>Quizzes</span>
        </Link>

        <nav className="navbar-nav">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `navbar-link ${isActive ? 'active' : ''}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/quizzes"
            className={({ isActive }) =>
              `navbar-link ${isActive ? 'active' : ''}`
            }
          >
            Quizzes
          </NavLink>
          {isAuthenticated && (
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `navbar-link ${isActive ? 'active' : ''}`
              }
            >
              Management
            </NavLink>
          )}
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `navbar-link ${isActive ? 'active' : ''}`
            }
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `navbar-link ${isActive ? 'active' : ''}`
            }
          >
            Contact
          </NavLink>
        </nav>

        <div className="navbar-actions">
          {isAuthenticated ? (
            <div className="user-dropdown">
              <button
                onClick={toggleUserDropdown}
                className="user-avatar-btn"
                aria-label="User menu"
              >
                <img
                  src={user.avatar}
                  alt="User Avatar"
                  className="user-avatar-icon"
                />
              </button>
              <div className={`user-dropdown-menu ${isUserDropdownOpen ? 'active' : ''}`}>
                <div className="dropdown-header">
                  <p className="dropdown-name">{user.name}</p>
                </div>
                <div className="dropdown-divider"></div>
                <Link to="/profile" className="dropdown-item">
                  Change Password
                </Link>
                <div className="dropdown-divider"></div>
                <button
                  onClick={() => {/* TODO: Implement logout */}}
                  className="dropdown-item"
                >
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/auth/login" className="btn btn-outline btn-sm">
                Login
              </Link>
              <Link to="/auth/register" className="btn btn-primary btn-sm">
                Register
              </Link>
            </div>
          )}

          <button
            onClick={toggleMobileMenu}
            className="navbar-mobile-toggle"
            aria-label="Toggle menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${isMobileMenuOpen ? 'active' : ''}`}>
        <nav className="mobile-menu-nav">
          <NavLink
            to="/"
            onClick={toggleMobileMenu}
            className={({ isActive }) =>
              `mobile-menu-link ${isActive ? 'active' : ''}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/quizzes"
            onClick={toggleMobileMenu}
            className={({ isActive }) =>
              `mobile-menu-link ${isActive ? 'active' : ''}`
            }
          >
            Quizzes
          </NavLink>
          <NavLink
            to="/about"
            onClick={toggleMobileMenu}
            className={({ isActive }) =>
              `mobile-menu-link ${isActive ? 'active' : ''}`
            }
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            onClick={toggleMobileMenu}
            className={({ isActive }) =>
              `mobile-menu-link ${isActive ? 'active' : ''}`
            }
          >
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
