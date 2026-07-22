import React, { useState, useRef, useEffect } from "react";
import styles from "./Navbar.module.css";
import { Search, Download, Menu, Sun, Moon, User, Flame } from "lucide-react";
import logoImg from "../../assets/logos/logo.png";
import { api } from "../../services/api";

export default function Navbar({ searchTerm, onSearchChange, onToggleSidebar, onOpenGetApp, isDarkMode, onToggleDarkMode, currentUser }) {
  const [showSearchResults, setShowSearchResults] = useState(false);
  const searchRef = useRef(null);


  // Simple search filter matching matches teams
  const matches = api.getMatches();
  const searchSuggestions = searchTerm.trim()
    ? matches.filter(m =>
      m.teams.team1.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.teams.team2.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.league.toLowerCase().includes(searchTerm.toLowerCase())
    ).slice(0, 4)
    : [];

  return (
    <header id="top-navbar" className={styles.navbar}>
      <div className={styles.container}>

        {/* Left Side: Brand Logo */}
        <div className={styles.brandGroup}>
          <div className={styles.logoWrapper}>
            <img src={logoImg} alt="LiveStrike Logo" className={styles.logoImg} />
            <div className={styles.brandText}>
              <span className={styles.brandName}>Live<span>Strike</span></span>
            </div>
          </div>
        </div>

        {/* Center: Intelligent Search Bar */}
        <div className={styles.searchContainer} ref={searchRef}>
          <div className={styles.searchBox}>
            <Search className={styles.searchIcon} size={18} />
            <input
              type="text"
              className={styles.searchInput}
              placeholder="Search matches, leagues, or teams..."
              value={searchTerm}
              onChange={(e) => {
                onSearchChange(e);
                setShowSearchResults(true);
              }}
              onFocus={() => setShowSearchResults(true)}
              id="match-search-input"
            />
            {searchTerm && (
              <span className={styles.searchShortcut}>ESC</span>
            )}
          </div>

          {/* Quick Search Suggestions Dropdown */}
          {showSearchResults && searchTerm.trim() && (
            <div className={`${styles.searchDropdown} animate-slide-down`}>
              <div className={styles.dropdownHeader}>Quick Search Matches</div>
              {searchSuggestions.length > 0 ? (
                <div className={styles.suggestionsList}>
                  {searchSuggestions.map((m) => (
                    <div
                      key={m.id}
                      className={styles.suggestionItem}
                      onClick={() => {
                        setShowSearchResults(false);
                        window.location.hash = `#/match/${m.id}`;
                      }}
                    >
                      <div className={styles.suggestionLeague}>{m.league} • {m.typeString}</div>
                      <div className={styles.suggestionTeams}>
                        {m.teams.team1.name} <span className={styles.vs}>vs</span> {m.teams.team2.name}
                      </div>
                      <span className={`${styles.statusBadge} ${styles[m.status]}`}>{m.status}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className={styles.noResults}>No matching sports games found</div>
              )}
            </div>
          )}
        </div>

        {/* Right Side: Quick Action Widgets */}
        <div className={styles.actions}>

          {/* Theme Toggler */}
          <button
            id="theme-toggler"
            onClick={onToggleDarkMode}
            className={styles.actionBtn}
            aria-label="Toggle display theme"
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDarkMode ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} />}
          </button>

          {/* User Profile/Sign In Button */}
          {currentUser ? (
            <div 
              className={styles.navbarUser} 
              onClick={onToggleSidebar}
              title={`Logged in as ${currentUser.name}`}
            >
              <div className={styles.navbarAvatar}>
                {currentUser.avatar || currentUser.name.charAt(0).toUpperCase()}
              </div>
              <span className={styles.navbarUsername}>{currentUser.name.split(' ')[0]}</span>
            </div>
          ) : (
            <button
              id="navbar-signin-btn"
              className={styles.signInBtn}
              onClick={() => window.location.hash = "#/login"}
            >
              <User size={14} />
              <span>Sign In</span>
            </button>
          )}

          {/* Download App CTA */}
          <button
            id="get-app-btn"
            className={styles.getAppBtn}
            onClick={onOpenGetApp}
          >
            <Download size={14} />
            <span>Download</span>
          </button>

          {/* Menu Drawer Toggle on Far Right */}
          <button
            id="sidebar-toggle-btn"
            className={styles.menuToggle}
            onClick={onToggleSidebar}
            aria-label="Open sidebar menu"
          >
            <Menu size={20} />
          </button>

        </div>
      </div>
    </header>
  );
}
