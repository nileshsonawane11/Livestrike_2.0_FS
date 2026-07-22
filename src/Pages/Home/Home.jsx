import React, { useState, useEffect } from "react";
import Navbar from "../../components/layout/Navbar";
import Sidebar from "../../components/layout/Sidebar";
import Dashboard from "../../components/layout/Dashboard";
import { AlertCircle, CheckCircle2, Copy, X } from "lucide-react";
import styles from "./Home.module.css";

export default function Home({ isDarkMode: propIsDarkMode, onToggleDarkMode, onNavigateToMatch, currentUser, onSignOut, onNavigateTo }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // Fallback state if props are not provided
  const [localDarkMode, setLocalDarkMode] = useState(false);
  const isDarkMode = propIsDarkMode !== undefined ? propIsDarkMode : localDarkMode;
  const handleToggleDarkMode = onToggleDarkMode || (() => setLocalDarkMode(prev => !prev));

  useEffect(() => {
    if (propIsDarkMode === undefined) {
      if (isDarkMode) {
        document.documentElement.classList.add("dark");
        document.body.classList.add("dark");
        document.documentElement.removeAttribute("data-theme");
      } else {
        document.documentElement.classList.remove("dark");
        document.body.classList.remove("dark");
        document.documentElement.setAttribute("data-theme", "light");
      }
    }
  }, [isDarkMode, propIsDarkMode]);
  
  // Custom interactive alert modal state for user menu selections
  const [alertConfig, setAlertConfig] = useState(null);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleToggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const triggerAlert = (title, message, type = "success") => {
    setAlertConfig({
      isOpen: true,
      title,
      message,
      type
    });
  };

  const handleMenuAction = (actionName, title) => {
    setIsSidebarOpen(false);

    switch (actionName) {
      case "settings":
        setAlertConfig({
          isOpen: true,
          title: "System Settings",
          message: "Configure your live notification limits. Push alerts are optimized to fire whenever boundaries (4s / 6s) or wickets are taken.",
          type: "info"
        });
        break;
      case "ads":
        setAlertConfig({
          isOpen: true,
          title: "LiveStrike Ads Portal",
          message: "Would you like to advertise your product on LiveStrike Sports? Ads are segmented into a weightless bento-card format that delivers high CTR.",
          type: "info"
        });
        break;
      case "share":
        setAlertConfig({
          isOpen: true,
          title: "Share LiveStrike App",
          message: "Copy the development App URL and share with your sports community:",
          type: "info",
          showShareInput: true
        });
        break;
      case "privacy":
        setAlertConfig({
          isOpen: true,
          title: "Privacy Policy",
          message: "At LiveStrike Sports, your sports logs and choice parameters are stored strictly locally in your current browsing session. We respect data integrity.",
          type: "info"
        });
        break;
      case "follow":
        setAlertConfig({
          isOpen: true,
          title: "Follow Us",
          message: "Catch live broadcast discussions and instant tweets on our official channels. Follow @LiveStrikeSports on modern social handles!",
          type: "success"
        });
        break;
      case "internship":
        setAlertConfig({
          isOpen: true,
          title: "Apply for Internship Offer! 🎓",
          message: "Are you a technology-focused sports analyst? Join the developer team as a Sport-Scraping Intern. Submit your CV to himanshupatil172007@gmail.com!",
          type: "success"
        });
        break;
      case "feedback":
        setAlertConfig({
          isOpen: true,
          title: "Submit Feedback 💬",
          message: "We value your sports analytics feedback! Send your queries and suggestions directly to us at feedback@livestrike.com.",
          type: "success"
        });
        break;
      case "about":
        setAlertConfig({
          isOpen: true,
          title: "About LiveStrike Sports",
          message: "LiveStrike Sports delivers zero-friction, premium scores of athletic games. We capture instantaneous updates for the modern fans.",
          type: "info"
        });
        break;
      case "support":
        setAlertConfig({
          isOpen: true,
          title: "Contact Support 📞",
          message: "Need help? Drop our corporate desks a support ticket at himanshupatil172007@gmail.com for instant developer assistance.",
          type: "success"
        });
        break;
      case "signout":
        setAlertConfig({
          isOpen: true,
          title: "Sign Out",
          message: "You have securely signed out of your sports analyst profile. Enter your email again to restore standard preferences.",
          type: "info"
        });
        break;
      default:
        break;
    }
  };

  const handleCopyShareLink = () => {
    const currentUrl = window.location.href;
    navigator.clipboard.writeText(currentUrl).then(() => {
      triggerAlert("Link Copied!", "Share link copied successfully to your clipboard. Send it to friends!", "success");
    });
  };

  return (
    <div className={styles.homeContainer}>
      
      {/* Top Header Navigation */}
      <Navbar 
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        onToggleSidebar={handleToggleSidebar}
        onOpenGetApp={() => triggerAlert("Get LiveStrike App", "LiveStrike Native App is cooking on Play Store & Apple iOS. Scan our codes to gain extreme performance gains!", "success")}
        isDarkMode={isDarkMode}
        onToggleDarkMode={handleToggleDarkMode}
        currentUser={currentUser}
      />

      {/* Slide out drawer Menu */}
      <Sidebar 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onMenuAction={handleMenuAction}
        currentUser={currentUser}
        onNavigateTo={onNavigateTo}
        onSignOut={onSignOut}
      />

      {/* Main Grid Content */}
      <div className="flex-grow">
        <Dashboard 
          searchTerm={searchTerm} 
          onTriggerAlert={(message) => triggerAlert("LiveStrike Dynamic Alert", message, "success")}
          onMatchClick={onNavigateToMatch}
        />
      </div>

      {/* App Alert Modals */}
      {alertConfig?.isOpen && (
        <div 
          className={styles.alertOverlay}
          onClick={() => setAlertConfig(null)}
          id="system-alert-modal-container"
        >
          <div 
            className={styles.alertModal}
            onClick={(e) => e.stopPropagation()}
            id="system-alert-popup"
          >
            <button 
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:text-slate-400 dark:hover:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 p-1.5 rounded-full transition-colors"
              onClick={() => setAlertConfig(null)}
            >
              <X size={14} />
            </button>
            
            <div className="text-center">
              <div className={styles.alertIconWrapper}>
                {alertConfig.type === "success" ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
              </div>
              
              <h3 className="text-lg font-black text-slate-900 dark:text-white leading-tight mb-2">
                {alertConfig.title}
              </h3>
              
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                {alertConfig.message}
              </p>

              {alertConfig.showShareInput && (
                <div className="mb-4 flex gap-2 items-center bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-2 pl-3">
                  <input 
                    type="text" 
                    readOnly 
                    value={window.location.href} 
                    className="text-xs text-slate-500 dark:text-slate-400 bg-transparent border-none outline-none flex-grow overflow-ellipsis select-all"
                  />
                  <button 
                    onClick={handleCopyShareLink}
                    className={styles.copyBtn}
                    title="Copy to clipboard"
                    id="copy-share-btn"
                  >
                    <Copy size={14} />
                  </button>
                </div>
              )}

              <button 
                id="alert-ack-btn"
                className={styles.ackBtn}
                onClick={() => setAlertConfig(null)}
              >
                Acknowledge
              </button>
            </div>
          </div>
        </div>
      )}


    </div>
  );
}
