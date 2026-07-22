import React, { useState, useEffect } from "react";
import styles from "./Dashboard.module.css";
import MatchCard, { TeamLogo } from "../cards/MatchCard";
import SportsFilter from "../sports/SportsFilter";
import MatchTabs from "../tabs/MatchTabs";
import PremiumBanner from "../banner/PremiumBanner";
import {
  AlertCircle,
  Plus,
  Volume2,
  X,
  Users,
  Trophy,
  Calendar
} from "lucide-react";


import { api } from "../../services/api";

function MatchCardSkeleton() {
  return (
    <div className={styles.skeletonCard}>
      <div className={styles.skeletonHeader}>
        <div className={styles.skeletonLineShort} />
        <div className={styles.skeletonPill} />
      </div>
      <div className={styles.skeletonBody}>
        <div className={styles.skeletonRow}>
          <div className={styles.skeletonCircle} />
          <div className={styles.skeletonLineMedium} />
        </div>
        <div className={styles.skeletonRow}>
          <div className={styles.skeletonCircle} />
          <div className={styles.skeletonLineMedium} />
        </div>
      </div>
      <div className={styles.skeletonFooter}>
        <div className={styles.skeletonLineLong} />
      </div>
    </div>
  );
}

const DEFAULT_TEAMS = [
  { name: "Chennai Super Kings", short: "CSK", sport: "cricket", logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuDYwJuA8N9k8OWBU4LlNo_FzCp00ebj-H6uVgO7jODMDhwQCJt9iJSPk2-me7mIuI9q3B-n0bmLNVbKMPGGNoLJlcx7pnFAbANTcQ62qyOtrb9_nR8Fun2p1E0MULWP721xAIM8j-TJw4Fp-1zCKOEp64yHd1fiqfZe0DO3rhV4Zjqt2gF118feacNuJAn-osCK9K16Mi_dNe5CvzTd0AEMXQqYT40vgmeduTOZ-m3GtT-G3RRFTOrXyCzwiu58-C1RJATZxbdjaAcr" },
  { name: "Mumbai Indians", short: "MI", sport: "cricket", logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuDJK1QBXR8tevJf7PwmpYn1CwAhaaYrrGkw1Z8VC7Jo38W_i6jM8CTOCVGsZj1Nm0a0aoAWxLSkyoiA1C6i8PElUiBb4zJzqVeizBAPq-RVyKfw_IuN5Hoqrm2wxGFCryshqGn8PValCvnH7NE36y8OfVDR2XtqFfh6Yv3jCnoPMfuJroCjYXmjysKS1vX33KzZOpcZXkWpguD1FRT66megVi_qJMJQEdvBJwgNXPDXstXC9kkWa9v9uVRPHKmG-7nP36ViQfg9cjdR" },
  { name: "Real Madrid", short: "RMA", sport: "football", logo: "" },
  { name: "Barcelona", short: "FCB", sport: "football", logo: "" },
  { name: "Los Angeles Lakers", short: "LAL", sport: "basketball", logo: "" },
  { name: "Golden State Warriors", short: "GSW", sport: "basketball", logo: "" },
  { name: "United States", short: "USA", sport: "volleyball", logo: "" },
  { name: "Brazil", short: "BRA", sport: "volleyball", logo: "" },
  { name: "Magnus Carlsen", short: "MC", sport: "chess", logo: "" },
  { name: "Hikaru Nakamura", short: "HN", sport: "chess", logo: "" }
];

const DEFAULT_TOURNAMENTS = [
  { name: "IPL 2026", sport: "cricket", format: "T20" },
  { name: "La Liga", sport: "football", format: "League" },
  { name: "NBA Playoffs", sport: "basketball", format: "Playoffs" },
  { name: "Nations League", sport: "volleyball", format: "Match" },
  { name: "Candidates Tournament", sport: "chess", format: "Classical" }
];

export default function Dashboard({ searchTerm = "", onTriggerAlert, onMatchClick }) {
  // State variables
  const [selectedSport, setSelectedSport] = useState("all");
  const [activeTab, setActiveTab] = useState("live"); // live, upcoming, completed, all
  const [matches, setMatches] = useState(() => {
    const saved = localStorage.getItem("livestrike_matches");
    return saved ? JSON.parse(saved) : api.getMatches();
  });
  const [selectedNewsIndex, setSelectedNewsIndex] = useState(0);
  const [autoUpdateEnabled, setAutoUpdateEnabled] = useState(true);
  const [toasts, setToasts] = useState([]);
  const [flashScores, setFlashScores] = useState({}); // To trigger scorecard flashes
  const [isLoading, setIsLoading] = useState(false);

  // Custom persistent states for teams & tournaments
  const [customTeams, setCustomTeams] = useState(() => {
    const saved = localStorage.getItem("livestrike_teams");
    return saved ? JSON.parse(saved) : [];
  });
  const [customTournaments, setCustomTournaments] = useState(() => {
    const saved = localStorage.getItem("livestrike_tournaments");
    return saved ? JSON.parse(saved) : [];
  });

  // FAB Menu expanded/collapsed state
  const [isFabMenuOpen, setIsFabMenuOpen] = useState(false);

  // Modals state
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isCreateTeamOpen, setIsCreateTeamOpen] = useState(false);
  const [isCreateTournamentOpen, setIsCreateTournamentOpen] = useState(false);
  
  const [selectedMatch, setSelectedMatch] = useState(null); // Inside match detail modal
  const [detailTab, setDetailTab] = useState("overview"); // overview, timeline, squads

  // Create Team form state
  const [newTeam, setNewTeam] = useState({
    sport: "cricket",
    name: "",
    short: "",
    logo: ""
  });

  // Create Tournament form state
  const [newTournament, setNewTournament] = useState({
    sport: "cricket",
    name: "",
    format: "",
    description: ""
  });

  // Create Match form state
  const [newMatch, setNewMatch] = useState({
    sport: "cricket",
    league: "IPL 2026",
    matchNumber: "Match 5",
    typeString: "T20",
    status: "live",
    team1Name: "",
    team2Name: "",
    team1Logo: "",
    team2Logo: "",
    team1Score: "0/0",
    team2Score: "0/0",
    note: "Match has just started"
  });

  // Custom inputs for "Other" selection
  const [customLeagueInput, setCustomLeagueInput] = useState("");
  const [customTeam1Input, setCustomTeam1Input] = useState("");
  const [customTeam2Input, setCustomTeam2Input] = useState("");

  const news = api.getNews();

  // Handle scorecard selection to open detailed statistics view
  const openMatchDetail = (match) => {
    if (onMatchClick) {
      onMatchClick(match.id);
    } else {
      setSelectedMatch(match);
      setDetailTab("overview");
    }
  };

  const closeMatchDetail = () => {
    setSelectedMatch(null);
  };

  // Helper trigger score flash animation
  const triggerScoreFlash = (matchId) => {
    setFlashScores(prev => ({ ...prev, [matchId]: true }));
    setTimeout(() => {
      setFlashScores(prev => ({ ...prev, [matchId]: false }));
    }, 1500);
  };

  // Toast pusher helper
  const pushToast = (teamName, title, message) => {
    const id = Date.now().toString() + Math.random().toString();
    setToasts(prev => [...prev, { id, team: teamName, title, message }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500);
  };

  const handleSportChange = (sportId) => {
    setIsLoading(true);
    setSelectedSport(sportId);
    setTimeout(() => setIsLoading(false), 400);
  };

  const handleTabChange = (tabId) => {
    setIsLoading(true);
    setActiveTab(tabId);
    setTimeout(() => setIsLoading(false), 400);
  };

  // Helper handlers to sync "Other" custom inputs
  const handleMatchSportChange = (sport) => {
    const matchingTournaments = [...DEFAULT_TOURNAMENTS, ...customTournaments].filter(t => t.sport === sport);
    const defaultLeague = matchingTournaments.length > 0 ? matchingTournaments[0].name : "__other__";
    const defaultFormat = matchingTournaments.length > 0 ? matchingTournaments[0].format : "Standard";
    
    const matchingTeams = [...DEFAULT_TEAMS, ...customTeams].filter(t => t.sport === sport);
    const defaultTeam1 = matchingTeams.length > 0 ? matchingTeams[0].name : "__other__";
    const defaultTeam2 = matchingTeams.length > 1 ? matchingTeams[1].name : "__other__";

    setNewMatch(prev => ({
      ...prev,
      sport,
      league: defaultLeague,
      typeString: defaultFormat,
      team1Name: defaultTeam1,
      team2Name: defaultTeam2,
      team1Logo: (matchingTeams.length > 0 && defaultTeam1 !== "__other__") ? matchingTeams[0].logo : "",
      team2Logo: (matchingTeams.length > 1 && defaultTeam2 !== "__other__") ? matchingTeams[1].logo : ""
    }));

    setCustomLeagueInput("");
    setCustomTeam1Input("");
    setCustomTeam2Input("");
  };

  const handleLeagueChange = (leagueName) => {
    if (leagueName === "__other__") {
      setNewMatch(prev => ({ ...prev, league: "__other__", typeString: "" }));
    } else {
      const tourney = [...DEFAULT_TOURNAMENTS, ...customTournaments].find(t => t.name === leagueName);
      setNewMatch(prev => ({
        ...prev,
        league: leagueName,
        typeString: tourney ? tourney.format : "Standard"
      }));
    }
  };

  const handleTeam1Change = (teamName) => {
    if (teamName === "__other__") {
      setNewMatch(prev => ({ ...prev, team1Name: "__other__", team1Logo: "" }));
    } else {
      const team = [...DEFAULT_TEAMS, ...customTeams].find(t => t.name === teamName);
      setNewMatch(prev => ({
        ...prev,
        team1Name: teamName,
        team1Logo: team ? team.logo : ""
      }));
    }
  };

  const handleTeam2Change = (teamName) => {
    if (teamName === "__other__") {
      setNewMatch(prev => ({ ...prev, team2Name: "__other__", team2Logo: "" }));
    } else {
      const team = [...DEFAULT_TEAMS, ...customTeams].find(t => t.name === teamName);
      setNewMatch(prev => ({
        ...prev,
        team2Name: teamName,
        team2Logo: team ? team.logo : ""
      }));
    }
  };

  // Submit handlers for Team and Tournament
  const handleCreateTeamSubmit = (e) => {
    e.preventDefault();
    if (!newTeam.name || !newTeam.short) {
      onTriggerAlert("Please input both Team Name and Short Name.");
      return;
    }

    const createdTeam = {
      sport: newTeam.sport,
      name: newTeam.name,
      short: newTeam.short.toUpperCase(),
      logo: newTeam.logo || `https://picsum.photos/seed/${newTeam.name}/100/100`
    };

    setCustomTeams(prev => {
      const updated = [...prev, createdTeam];
      localStorage.setItem("livestrike_teams", JSON.stringify(updated));
      return updated;
    });

    setIsCreateTeamOpen(false);
    onTriggerAlert(`Successfully created custom team: ${newTeam.name} (${createdTeam.short})!`);

    // Reset team state
    setNewTeam({
      sport: "cricket",
      name: "",
      short: "",
      logo: ""
    });
  };

  const handleCreateTournamentSubmit = (e) => {
    e.preventDefault();
    if (!newTournament.name) {
      onTriggerAlert("Please input Tournament Name.");
      return;
    }

    const createdTournament = {
      sport: newTournament.sport,
      name: newTournament.name,
      format: newTournament.format || "Standard",
      description: newTournament.description
    };

    setCustomTournaments(prev => {
      const updated = [...prev, createdTournament];
      localStorage.setItem("livestrike_tournaments", JSON.stringify(updated));
      return updated;
    });

    setIsCreateTournamentOpen(false);
    onTriggerAlert(`Successfully created tournament: ${newTournament.name}!`);

    // Reset tournament state
    setNewTournament({
      sport: "cricket",
      name: "",
      format: "",
      description: ""
    });
  };

  // Create match modal controls
  const handleCreateMatchSubmit = (e) => {
    e.preventDefault();
    const finalLeague = newMatch.league === "__other__" ? customLeagueInput : newMatch.league;
    const finalTeam1 = newMatch.team1Name === "__other__" ? customTeam1Input : newMatch.team1Name;
    const finalTeam2 = newMatch.team2Name === "__other__" ? customTeam2Input : newMatch.team2Name;

    if (!finalTeam1 || !finalTeam2) {
      onTriggerAlert("Please input both Team Names to publish a match.");
      return;
    }

    const createdMatchId = `custom-match-${Date.now()}`;
    
    // Helper to get short code
    const getShortName = (name) => {
      const found = [...DEFAULT_TEAMS, ...customTeams].find(t => t.name === name);
      return found ? found.short : name.substring(0, 3).toUpperCase();
    };

    const getLogo = (name, fallbackUrl) => {
      const found = [...DEFAULT_TEAMS, ...customTeams].find(t => t.name === name);
      return found?.logo || fallbackUrl;
    };

    const mappedMatch = {
      id: createdMatchId,
      sport: newMatch.sport,
      league: finalLeague,
      matchNumber: newMatch.matchNumber,
      status: newMatch.status,
      typeString: newMatch.typeString,
      teams: {
        team1: {
          name: finalTeam1,
          short: getShortName(finalTeam1),
          logo: getLogo(finalTeam1, newMatch.team1Logo || "https://picsum.photos/seed/placeholder1/100/100"),
          score: newMatch.team1Score,
          scoreVal: parseInt(newMatch.team1Score) || 0,
          wickets: 0,
          overs: "0.0"
        },
        team2: {
          name: finalTeam2,
          short: getShortName(finalTeam2),
          logo: getLogo(finalTeam2, newMatch.team2Logo || "https://picsum.photos/seed/placeholder2/100/100"),
          score: newMatch.team2Score,
          scoreVal: parseInt(newMatch.team2Score) || 0,
          wickets: 0,
          overs: "0.0"
        }
      },
      note: newMatch.note,
      timeline: [
        { id: "initial-ts", over: "0.0", event: "START", desc: "The strategic match has officially commenced.", type: "normal" }
      ],
      squads: {
        team1: [
          { name: `${finalTeam1} Captain`, role: "Key Player", stats: "Active" }
        ],
        team2: [
          { name: `${finalTeam2} Captain`, role: "Key Player", stats: "Active" }
        ]
      }
    };

    setMatches(prev => {
      const updated = [mappedMatch, ...prev];
      localStorage.setItem("livestrike_matches", JSON.stringify(updated));
      return updated;
    });
    setIsCreateModalOpen(false);
    onTriggerAlert(`Successfully created custom match: ${finalTeam1} vs ${finalTeam2}!`);

    // Clear state
    setNewMatch({
      sport: "cricket",
      league: "IPL 2026",
      matchNumber: "Match 5",
      typeString: "T20",
      status: "live",
      team1Name: "",
      team2Name: "",
      team1Logo: "",
      team2Logo: "",
      team1Score: "0/0",
      team2Score: "0/0",
      note: "Match has just started"
    });
    setCustomLeagueInput("");
    setCustomTeam1Input("");
    setCustomTeam2Input("");
  };

  // Filter calculation logics
  const filteredMatchesBySport = selectedSport === "all"
    ? matches
    : matches.filter(m => m.sport === selectedSport);

  const filteredMatches = activeTab === "all"
    ? filteredMatchesBySport.filter(m =>
      m.teams.team1.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.teams.team2.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.league.toLowerCase().includes(searchTerm.toLowerCase())
    )
    : filteredMatchesBySport.filter(m =>
      m.status === activeTab && (
        m.teams.team1.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.teams.team2.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.league.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );

  return (
    <main className={styles.main}>

      {/* Ticker System Alerts (Toast) */}
      <div className={styles.toastContainer} id="dynamic-toast-feed">
        {toasts.map(toast => (
          <div key={toast.id} className={styles.toast}>
            <Volume2 size={20} className="text-rose-500 shrink-0 mt-0.5" />
            <div>
              <div className={styles.toastTitle}>{toast.title}</div>
              <div className="font-semibold text-xs text-slate-300 mt-0.5">{toast.team}</div>
              <div className={styles.toastBody}>{toast.message}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Sports Navigation (Segmented Controls) */}
      <SportsFilter selectedSport={selectedSport} onSelectSport={handleSportChange} />

      {/* Filter Tabs */}
      <MatchTabs activeTab={activeTab} onChangeTab={handleTabChange} />

      {/* Center Max Width Content Container */}
      <div className={styles.contentContainer}>

        {/* Featured News Card */}
        {news.length > 0 && (
          <div className={styles.newsCard}>
            <div className={styles.newsGradient} />
            <div>
              <div className={styles.newsLabel}>Featured News</div>
              <h4 className={styles.newsTitle}>{news[selectedNewsIndex].title}</h4>
              <p className={styles.newsDesc}>{news[selectedNewsIndex].description}</p>
            </div>
            <button
              className={styles.newsButton}
              onClick={() => onTriggerAlert(`Reading: ${news[selectedNewsIndex].title}`)}
            >
              <span>Read Full Article</span>
              <Volume2 size={14} />
            </button>
          </div>
        )}


        {/* Conditional Rendering of match data card grid */}
        {isLoading ? (
          <div className={styles.bentoGrid}>
            <MatchCardSkeleton />
            <MatchCardSkeleton />
            <MatchCardSkeleton />
          </div>
        ) : filteredMatches.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.iconWrapper}>
    <AlertCircle size={40} className="text-gray-400" />
  </div>
            <h3 className={styles.emptyTitle}>No Matches Found</h3>
            <p className={styles.emptyText}>
              We couldn't find matches matching the selected criteria. Try checking another sport category.
            </p>
          </div>
        ) : (
          <div className={styles.bentoGrid} id="scorecard-grid">
            {filteredMatches.map((match) => {
              const isFlashed = flashScores[match.id];

              return (
                <MatchCard
                  key={match.id}
                  match={match}
                  onClick={openMatchDetail}
                  isFlashed={isFlashed}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Overlay to close FAB menu when clicking outside */}
      {isFabMenuOpen && (
        <div 
          className={styles.fabOverlay} 
          onClick={() => setIsFabMenuOpen(false)} 
        />
      )}

      {/* FAB Options Menu */}
      {isFabMenuOpen && (
        <div className={styles.fabMenu} id="fab-options-menu">
          <button 
            className={styles.fabMenuItem} 
            onClick={() => {
              setIsFabMenuOpen(false);
              setIsCreateTeamOpen(true);
            }}
          >
            <span className={styles.fabMenuLabel}>Create a Team</span>
            <div className={styles.fabMenuIcon}>
              <Users size={18} />
            </div>
          </button>

          <button 
            className={styles.fabMenuItem} 
            onClick={() => {
              setIsFabMenuOpen(false);
              setIsCreateTournamentOpen(true);
            }}
          >
            <span className={styles.fabMenuLabel}>Create New Tournament</span>
            <div className={styles.fabMenuIcon}>
              <Trophy size={18} />
            </div>
          </button>

          <button 
            className={styles.fabMenuItem} 
            onClick={() => {
              setIsFabMenuOpen(false);
              // Trigger default initialization for sport matches
              handleMatchSportChange("cricket");
              setIsCreateModalOpen(true);
            }}
          >
            <span className={styles.fabMenuLabel}>Schedule a New Match</span>
            <div className={styles.fabMenuIcon}>
              <Calendar size={18} />
            </div>
          </button>
        </div>
      )}

      {/* Primary Floating Action Button (FAB) */}
      <button
        id="fab-button-create-match"
        className={`${styles.fab} ${isFabMenuOpen ? styles.fabExpanded : ""}`}
        onClick={() => setIsFabMenuOpen(!isFabMenuOpen)}
        title="Quick Actions Menu"
      >
        <Plus size={28} />
      </button>

      {/* MODAL 1: Create Custom Team */}
      {isCreateTeamOpen && (
        <div className={styles.modalOverlay} onClick={() => setIsCreateTeamOpen(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()} id="create-team-form-modal">
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>Create New Team</h3>
              <button className={styles.modalClose} onClick={() => setIsCreateTeamOpen(false)}>
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleCreateTeamSubmit}>
              <div className={styles.modalBody}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Select Sport Category</label>
                  <select
                    className={styles.select}
                    value={newTeam.sport}
                    onChange={(e) => setNewTeam({ ...newTeam, sport: e.target.value })}
                  >
                    <option value="cricket">Cricket</option>
                    <option value="football">Football</option>
                    <option value="volleyball">Volleyball</option>
                    <option value="kabaddi">Kabaddi</option>
                    <option value="chess">Chess</option>
                    <option value="basketball">Basketball</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Team Name</label>
                  <input
                    type="text"
                    className={styles.input}
                    required
                    value={newTeam.name}
                    onChange={(e) => setNewTeam({ ...newTeam, name: e.target.value })}
                    placeholder="e.g. Royal Challengers Bengaluru"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Short Code / Abbreviation</label>
                  <input
                    type="text"
                    className={styles.input}
                    required
                    maxLength={5}
                    value={newTeam.short}
                    onChange={(e) => setNewTeam({ ...newTeam, short: e.target.value })}
                    placeholder="e.g. RCB"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Logo URL (Optional)</label>
                  <input
                    type="url"
                    className={styles.input}
                    value={newTeam.logo}
                    onChange={(e) => setNewTeam({ ...newTeam, logo: e.target.value })}
                    placeholder="e.g. https://domain.com/logo.png"
                  />
                </div>

                <button type="submit" className={styles.submitBtn}>
                  Create Team 🛡️
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Create New Tournament */}
      {isCreateTournamentOpen && (
        <div className={styles.modalOverlay} onClick={() => setIsCreateTournamentOpen(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()} id="create-tournament-form-modal">
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>Create New Tournament</h3>
              <button className={styles.modalClose} onClick={() => setIsCreateTournamentOpen(false)}>
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleCreateTournamentSubmit}>
              <div className={styles.modalBody}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Select Sport Category</label>
                  <select
                    className={styles.select}
                    value={newTournament.sport}
                    onChange={(e) => setNewTournament({ ...newTournament, sport: e.target.value })}
                  >
                    <option value="cricket">Cricket</option>
                    <option value="football">Football</option>
                    <option value="volleyball">Volleyball</option>
                    <option value="kabaddi">Kabaddi</option>
                    <option value="chess">Chess</option>
                    <option value="basketball">Basketball</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Tournament Name</label>
                  <input
                    type="text"
                    className={styles.input}
                    required
                    value={newTournament.name}
                    onChange={(e) => setNewTournament({ ...newTournament, name: e.target.value })}
                    placeholder="e.g. ICC T20 World Cup"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Format / Type</label>
                  <input
                    type="text"
                    className={styles.input}
                    value={newTournament.format}
                    onChange={(e) => setNewTournament({ ...newTournament, format: e.target.value })}
                    placeholder="e.g. T20, Knockout, Group Stage"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Description / Details</label>
                  <input
                    type="text"
                    className={styles.input}
                    value={newTournament.description}
                    onChange={(e) => setNewTournament({ ...newTournament, description: e.target.value })}
                    placeholder="e.g. Global championship matches"
                  />
                </div>

                <button type="submit" className={styles.submitBtn}>
                  Create Tournament 🏆
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: Schedule Custom Match Form */}
      {isCreateModalOpen && (
        <div className={styles.modalOverlay} onClick={() => setIsCreateModalOpen(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()} id="create-match-form-modal">
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>Schedule Custom Live Match</h3>
              <button className={styles.modalClose} onClick={() => setIsCreateModalOpen(false)}>
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleCreateMatchSubmit}>
              <div className={styles.modalBody}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Select Sport Category</label>
                  <select
                    className={styles.select}
                    value={newMatch.sport}
                    onChange={(e) => handleMatchSportChange(e.target.value)}
                  >
                    <option value="cricket">Cricket</option>
                    <option value="football">Football</option>
                    <option value="volleyball">Volleyball</option>
                    <option value="kabaddi">Kabaddi</option>
                    <option value="chess">Chess</option>
                    <option value="basketball">Basketball</option>
                  </select>
                </div>

                <div className={styles.row}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>League / Tournament</label>
                    <select
                      className={styles.select}
                      value={newMatch.league}
                      onChange={(e) => handleLeagueChange(e.target.value)}
                    >
                      {[...DEFAULT_TOURNAMENTS, ...customTournaments]
                        .filter(t => t.sport === newMatch.sport)
                        .map((t, idx) => (
                          <option key={idx} value={t.name}>{t.name}</option>
                        ))
                      }
                      <option value="__other__">Other (Enter custom name)...</option>
                    </select>
                    {newMatch.league === "__other__" && (
                      <input
                        type="text"
                        style={{ marginTop: "8px" }}
                        className={styles.input}
                        required
                        value={customLeagueInput}
                        onChange={(e) => setCustomLeagueInput(e.target.value)}
                        placeholder="Enter Tournament Name"
                      />
                    )}
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Format Type</label>
                    <input
                      type="text"
                      className={styles.input}
                      value={newMatch.typeString}
                      onChange={(e) => setNewMatch({ ...newMatch, typeString: e.target.value })}
                      placeholder="e.g. T20, Matchday 26"
                    />
                  </div>
                </div>

                <div className={styles.row}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Team 1 (Home)</label>
                    <select
                      className={styles.select}
                      value={newMatch.team1Name}
                      onChange={(e) => handleTeam1Change(e.target.value)}
                    >
                      <option value="">-- Select Team --</option>
                      {[...DEFAULT_TEAMS, ...customTeams]
                        .filter(t => t.sport === newMatch.sport)
                        .map((t, idx) => (
                          <option key={idx} value={t.name}>{t.name} ({t.short})</option>
                        ))
                      }
                      <option value="__other__">Other (Enter custom name)...</option>
                    </select>
                    {(newMatch.team1Name === "__other__" || !newMatch.team1Name) && (
                      <input
                        type="text"
                        style={{ marginTop: "8px" }}
                        className={styles.input}
                        required
                        value={newMatch.team1Name === "__other__" ? customTeam1Input : ""}
                        onChange={(e) => {
                          setNewMatch(prev => ({ ...prev, team1Name: "__other__" }));
                          setCustomTeam1Input(e.target.value);
                        }}
                        placeholder="Enter Team 1 Name"
                      />
                    )}
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Team 2 (Away)</label>
                    <select
                      className={styles.select}
                      value={newMatch.team2Name}
                      onChange={(e) => handleTeam2Change(e.target.value)}
                    >
                      <option value="">-- Select Team --</option>
                      {[...DEFAULT_TEAMS, ...customTeams]
                        .filter(t => t.sport === newMatch.sport)
                        .map((t, idx) => (
                          <option key={idx} value={t.name}>{t.name} ({t.short})</option>
                        ))
                      }
                      <option value="__other__">Other (Enter custom name)...</option>
                    </select>
                    {(newMatch.team2Name === "__other__" || !newMatch.team2Name) && (
                      <input
                        type="text"
                        style={{ marginTop: "8px" }}
                        className={styles.input}
                        required
                        value={newMatch.team2Name === "__other__" ? customTeam2Input : ""}
                        onChange={(e) => {
                          setNewMatch(prev => ({ ...prev, team2Name: "__other__" }));
                          setCustomTeam2Input(e.target.value);
                        }}
                        placeholder="Enter Team 2 Name"
                      />
                    )}
                  </div>
                </div>

                <div className={styles.row}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Team 1 Score</label>
                    <input
                      type="text"
                      className={styles.input}
                      value={newMatch.team1Score}
                      onChange={(e) => setNewMatch({ ...newMatch, team1Score: e.target.value })}
                      placeholder="e.g. 156/4, 2"
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Team 2 Score</label>
                    <input
                      type="text"
                      className={styles.input}
                      value={newMatch.team2Score}
                      onChange={(e) => setNewMatch({ ...newMatch, team2Score: e.target.value })}
                      placeholder="e.g. 45/1, 1"
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Match Commentary / Custom Status Note</label>
                  <input
                    type="text"
                    className={styles.input}
                    value={newMatch.note}
                    onChange={(e) => setNewMatch({ ...newMatch, note: e.target.value })}
                    placeholder="e.g. Team 1 elected to bat first"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Match Status</label>
                  <select
                    className={styles.select}
                    value={newMatch.status}
                    onChange={(e) => setNewMatch({ ...newMatch, status: e.target.value })}
                  >
                    <option value="live">Live (Dynamic Updates Active)</option>
                    <option value="upcoming">Upcoming</option>
                    <option value="completed">Completed / Final</option>
                  </select>
                </div>

                <button type="submit" className={styles.submitBtn}>
                  Schedule Match 🚀
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Interactive Match Detailed View Drawer */}
      {selectedMatch && (
        <div className={styles.modalOverlay} onClick={closeMatchDetail}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()} style={{ maxWidth: "600px" }} id="match-details-modal">
            <div className={styles.modalHeader}>
              <div>
                <span className={styles.modalLeague}>{selectedMatch.league}</span>
                <h3 className={styles.modalMatchTitle}>
                  {selectedMatch.teams.team1.name} vs {selectedMatch.teams.team2.name}
                </h3>
              </div>
              <button className={styles.modalClose} onClick={closeMatchDetail}>
                <X size={16} />
              </button>
            </div>

            {/* Modal Detail Tabs Navigation */}
            <div className={styles.tabHeader}>
              <button
                onClick={() => setDetailTab("overview")}
                className={`${styles.tabBtn} ${detailTab === "overview" ? styles.tabBtnActive : ""}`}
              >
                Overview
              </button>
              <button
                onClick={() => setDetailTab("timeline")}
                className={`${styles.tabBtn} ${detailTab === "timeline" ? styles.tabBtnActive : ""}`}
              >
                Ball-by-Ball Timeline
              </button>
              <button
                onClick={() => setDetailTab("squads")}
                className={`${styles.tabBtn} ${detailTab === "squads" ? styles.tabBtnActive : ""}`}
              >
                Lineups & Squads
              </button>
            </div>

            <div className={styles.modalBody}>
              {/* TAB 1: OVERVIEW */}
              {detailTab === "overview" && (
                <div className={styles.modalOverview}>
                  <div className={styles.modalSummaryCard}>
                    <div className={styles.modalTeamBlock}>
                      <div className={styles.modalLogoWrapper}>
                        <TeamLogo shortName={selectedMatch.teams.team1.short} name={selectedMatch.teams.team1.name} />
                      </div>
                      <p className={styles.modalTeamName}>{selectedMatch.teams.team1.name}</p>
                      <h4 className={`${styles.modalTeamScore} ${styles.scoreRed}`}>{selectedMatch.teams.team1.score}</h4>
                    </div>

                    <div className={styles.modalVsBadge}>
                      VS
                    </div>

                    <div className={styles.modalTeamBlock}>
                      <div className={styles.modalLogoWrapper}>
                        <TeamLogo shortName={selectedMatch.teams.team2.short} name={selectedMatch.teams.team2.name} />
                      </div>
                      <p className={styles.modalTeamName}>{selectedMatch.teams.team2.name}</p>
                      <h4 className={styles.modalTeamScore}>{selectedMatch.teams.team2.score}</h4>
                    </div>
                  </div>

                  {/* Highlights section */}
                  <div className={styles.modalHighlights}>
                    <h4 className={styles.modalSectionTitle}>Status commentary</h4>
                    <div className={styles.modalCommentaryBox}>
                      <p className={styles.modalCommentaryText}>{selectedMatch.note}</p>
                    </div>
                  </div>

                  {/* Sport metadata info labels */}
                  <div className={styles.modalMetaGrid}>
                    <div className={styles.modalMetaCard}>
                      <span className={styles.modalMetaLabel}>SPORT SCENARIO</span>
                      <strong className={styles.modalMetaValue}>{selectedMatch.sport}</strong>
                    </div>
                    <div className={styles.modalMetaCard}>
                      <span className={styles.modalMetaLabel}>LEAGUE STAGE</span>
                      <strong className={styles.modalMetaValue}>{selectedMatch.league} ({selectedMatch.typeString})</strong>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: Ball-by-Ball TIMELINE */}
              {detailTab === "timeline" && (
                <div className={styles.timeline}>
                  {selectedMatch.timeline && selectedMatch.timeline.length > 0 ? (
                    selectedMatch.timeline.map((item) => (
                      <div key={item.id} className={styles.timelineItem}>
                        <div className={styles.timeDot}>
                          <span>{item.over}</span>
                        </div>
                        <div className={styles.timelineContent}>
                          <span
                            className={styles.timelineEvent}
                            style={{
                              color: item.type === "wicket" ? "#dc2626" : (item.type === "boundary" ? "#10b981" : "#0369a1")
                            }}
                          >
                            {item.event}
                          </span>
                          <p className={styles.timelineDesc}>{item.desc}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className={styles.modalEmpty}>
                      No ball-by-ball timeline reported for this upcoming match yet.
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: ROSTERS AND SQUADS */}
              {detailTab === "squads" && (
                <div className={styles.squadGrid}>
                  {/* Home Roster */}
                  <div className={styles.squadTeam}>
                    <h4 className={styles.squadTeamTitle}>{selectedMatch.teams.team1.name}</h4>
                    <div className={styles.squadList}>
                      {selectedMatch.squads.team1.map((player, index) => (
                        <div key={index} className={styles.squadRow}>
                          <div>
                            <span className={styles.playerName}>{player.name}</span>
                            <span className={styles.playerPosition}>({player.role})</span>
                          </div>
                          <span className={styles.playerStats}>{player.stats}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Away Roster */}
                  <div className={styles.squadTeam}>
                    <h4 className={styles.squadTeamTitle}>{selectedMatch.teams.team2.name}</h4>
                    <div className={styles.squadList}>
                      {selectedMatch.squads.team2.map((player, index) => (
                        <div key={index} className={styles.squadRow}>
                          <div>
                            <span className={styles.playerName}>{player.name}</span>
                            <span className={styles.playerPosition}>({player.role})</span>
                          </div>
                          <span className={styles.playerStats}>{player.stats}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </main>
  );
}
