import React, { useState, useEffect } from "react";
import Home from "../pages/Home/Home";
import MatchDetails from "../pages/match/matchDetails";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Profile from "../pages/Profile/Profile";

export default function AppRoutes() {
  const [currentRoute, setCurrentRoute] = useState({ page: "home", params: {} });
  const [currentUser, setCurrentUser] = useState(() => {
    const cached = localStorage.getItem("currentUser");
    return cached ? JSON.parse(cached) : null;
  });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith("#/match/")) {
        const matchId = hash.replace("#/match/", "");
        setCurrentRoute({ page: "match", params: { id: matchId } });
      } else if (
        hash === "#/login" || 
        hash === "#/forgot-password" || 
        hash === "#/reset-password" || 
        hash === "#/verify-otp" || 
        hash === "#/verify-email" || 
        hash === "#/reset-success"
      ) {
        setCurrentRoute({ page: "login", params: { step: hash.substring(2) } });
      } else if (hash === "#/register" || hash === "#/account-success") {
        setCurrentRoute({ page: "register", params: { step: hash.substring(2) } });
      } else if (hash === "#/profile") {
        setCurrentRoute({ page: "profile", params: {} });
      } else {
        setCurrentRoute({ page: "home", params: {} });
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    handleHashChange(); // initial check

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const navigateTo = (path) => {
    window.location.hash = path;
  };

  // Keep track of dark mode globally so it persists across page transitions
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return document.documentElement.classList.contains("dark") || 
           document.body.classList.contains("dark");
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      document.body.classList.add("dark");
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.classList.remove("dark");
      document.body.classList.remove("dark");
      document.documentElement.setAttribute("data-theme", "light");
    }
  }, [isDarkMode]);

  const handleSignOut = () => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
    navigateTo("#/");
  };

  if (currentRoute.page === "match") {
    return (
      <MatchDetails 
        matchId={currentRoute.params.id} 
        isDarkMode={isDarkMode} 
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)} 
        onNavigateHome={() => navigateTo("#/")}
        currentUser={currentUser}
        onSignOut={handleSignOut}
        onNavigateTo={navigateTo}
      />
    );
  }

  if (currentRoute.page === "login") {
    return (
      <Login
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          navigateTo("#/");
        }}
        onNavigateTo={navigateTo}
        step={currentRoute.params.step || "login"}
      />
    );
  }

  if (currentRoute.page === "register") {
    return (
      <Register
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        onNavigateTo={navigateTo}
        step={currentRoute.params.step || "register"}
      />
    );
  }

  if (currentRoute.page === "profile") {
    return (
      <Profile
        currentUser={currentUser}
        onNavigateTo={navigateTo}
        onUserUpdate={setCurrentUser}
        onSignOut={handleSignOut}
      />
    );
  }

  return (
    <Home 
      isDarkMode={isDarkMode} 
      onToggleDarkMode={() => setIsDarkMode(!isDarkMode)} 
      onNavigateToMatch={(id) => navigateTo(`#/match/${id}`)}
      currentUser={currentUser}
      onSignOut={handleSignOut}
      onNavigateTo={navigateTo}
    />
  );
}

