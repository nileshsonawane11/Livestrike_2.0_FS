import React from "react";
import styles from "./Sidebar.module.css";
import { 
  X, 
  Settings, 
  Share2, 
  ShieldCheck, 
  Target, 
  Award, 
  MessageSquare,
  Info,
  HelpCircle,
  LogOut, 
  ChevronRight 
} from "lucide-react";

export default function Sidebar({ isOpen, onClose, onMenuAction, currentUser, onNavigateTo, onSignOut }) {
  const handleItemClick = (actionName, title) => {
    onMenuAction(actionName, title);
  };

  return (
    <>
      {/* Overlay backdrop */}
      <div 
        className={`${styles.overlay} ${isOpen ? styles.overlayActive : ""}`} 
        onClick={onClose}
      />

      {/* Slide-out drawer */}
      <aside 
        id="side-menu-drawer"
        className={`${styles.drawer} ${isOpen ? styles.drawerActive : ""}`}
      >
        {/* Close Button at top right */}
        <div className={styles.topBar}>
          <button 
            id="sidebar-close-btn"
            className={styles.closeBtn} 
            onClick={onClose}
            aria-label="Close sidebar menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* User profile section */}
        {currentUser ? (
          <div 
            className={styles.profileCard} 
            id="user-profile-card" 
            style={{ cursor: "pointer" }}
            onClick={() => {
              onClose();
              onNavigateTo("#/profile");
            }}
          >
            <div className={styles.avatar}>
              {currentUser.avatar || currentUser.name.charAt(0).toUpperCase()}
              <span className={styles.onlineDot} />
            </div>
            <div className={styles.profileInfo}>
              <h3 className={styles.name}>{currentUser.name}</h3>
              <span className={styles.badge}>{currentUser.role || "User"}</span>
            </div>
            <ChevronRight size={16} className={styles.chevron} />
          </div>
        ) : (
          <div className={styles.guestCard} id="guest-profile-card">
            <div className={styles.guestAvatar}>?</div>
            <div className={styles.guestInfo}>
              <h3 className={styles.guestName}>Guest Analyst</h3>
              <span className={styles.guestSub}>Sign in to save preferences</span>
            </div>
            <div className={styles.guestActions}>
              <button 
                id="sidebar-signin-btn"
                className={styles.guestLoginBtn}
                onClick={() => {
                  onClose();
                  onNavigateTo("#/login");
                }}
              >
                Sign In
              </button>
              <button 
                id="sidebar-register-btn"
                className={styles.guestRegisterBtn}
                onClick={() => {
                  onClose();
                  onNavigateTo("#/register");
                }}
              >
                Register
              </button>
            </div>
          </div>
        )}

        {/* Navigation container scrollable */}
        <div className={styles.navScroll}>
          {/* MAIN SECTION */}
          <div className={styles.sectionHeader}>MAIN</div>
          <nav className={styles.navSection}>
            <button 
              className={styles.navItem} 
              onClick={() => handleItemClick("settings", "Settings")}
            >
              <span className={styles.itemLabel}>
                <span className={styles.iconWrapper}>
                  <Settings size={18} />
                </span>
                <span>Settings</span>
              </span>
            </button>

            <button 
              className={styles.navItem} 
              onClick={() => handleItemClick("ads", "LiveStrike Ads")}
            >
              <span className={styles.itemLabel}>
                <span className={`${styles.iconWrapper} ${styles.adsIconWrapper}`}>
                  <span className={styles.adsIconText}>Ad</span>
                </span>
                <span>LiveStrike Ads</span>
              </span>
            </button>
          </nav>

          {/* MORE SECTION */}
          <div className={styles.sectionHeader}>MORE</div>
          <nav className={styles.navSection}>
            <button 
              className={styles.navItem} 
              onClick={() => handleItemClick("share", "Share App")}
            >
              <span className={styles.itemLabel}>
                <span className={styles.iconWrapper}>
                  <Share2 size={18} />
                </span>
                <span>Share App</span>
              </span>
            </button>

            <button 
              className={styles.navItem} 
              onClick={() => handleItemClick("privacy", "Privacy Policy")}
            >
              <span className={styles.itemLabel}>
                <span className={styles.iconWrapper}>
                  <ShieldCheck size={18} />
                </span>
                <span>Privacy Policy</span>
              </span>
            </button>

            <button 
              className={styles.navItem} 
              onClick={() => handleItemClick("follow", "Follow Us")}
            >
              <span className={styles.itemLabel}>
                <span className={styles.iconWrapper}>
                  <Target size={18} />
                </span>
                <span>Follow Us</span>
              </span>
            </button>

            <button 
              className={styles.navItem} 
              onClick={() => handleItemClick("internship", "Internship Offer")}
            >
              <span className={styles.itemLabel}>
                <span className={styles.iconWrapper}>
                  <Award size={18} />
                </span>
                <span>Internship Offer</span>
              </span>
              <span className={styles.navBadge}>new</span>
            </button>
          </nav>

          <div className={styles.divider} />

          {/* UTILITY SECTION */}
          <nav className={styles.navSection}>
            <button 
              className={styles.navItem} 
              onClick={() => handleItemClick("feedback", "Feedback")}
            >
              <span className={styles.itemLabel}>
                <span className={styles.iconWrapper}>
                  <MessageSquare size={18} />
                </span>
                <span>Feedback</span>
              </span>
            </button>

            <button 
              className={styles.navItem} 
              onClick={() => handleItemClick("about", "About Us")}
            >
              <span className={styles.itemLabel}>
                <span className={styles.iconWrapper}>
                  <Info size={18} />
                </span>
                <span>About Us</span>
              </span>
            </button>

            <button 
              className={styles.navItem} 
              onClick={() => handleItemClick("support", "Support")}
            >
              <span className={styles.itemLabel}>
                <span className={styles.iconWrapper}>
                  <HelpCircle size={18} />
                </span>
                <span>Support</span>
              </span>
            </button>
          </nav>

          <div className={styles.divider} />

          {/* LOGOUT */}
          {currentUser && (
            <nav className={styles.navSection}>
              <button 
                id="signout-button"
                className={`${styles.navItem} ${styles.logoutItem}`} 
                onClick={() => {
                  onClose();
                  onSignOut();
                  handleItemClick("signout", "Logout");
                }}
              >
                <span className={styles.itemLabel}>
                  <span className={styles.logoutIconWrapper}>
                    <LogOut size={18} />
                  </span>
                  <span className={styles.logoutText}>Logout</span>
                </span>
              </button>
            </nav>
          )}
        </div>
      </aside>
    </>
  );
}
