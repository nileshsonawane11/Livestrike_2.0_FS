import React, { useState, useEffect } from "react";
import Navbar from "../../components/layout/Navbar";
import Sidebar from "../../components/layout/Sidebar";
import { TeamLogo } from "../../components/cards/MatchCard";
import { api } from "../../services/api";
import {
  ArrowLeft, Calendar, MapPin, Users, Coins, Award, Clock, Eye,
  Activity, Shield, Flame, BookOpen, AlertCircle, CheckCircle2, Copy,
  Trophy, Crown, Zap, Play, Volume2, Tv, Sparkles, Share2, Info, ChevronRight
} from "lucide-react";
import styles from "./matchDetails.module.css";

export default function MatchDetails({ matchId, isDarkMode, onToggleDarkMode, onNavigateHome, matches: propMatches, currentUser, onSignOut, onNavigateTo }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("info"); // info, live, scoreboard, squad
  const [activeInningsTab, setActiveInningsTab] = useState("team1"); // team1 or team2 innings for cricket
  const [alertConfig, setAlertConfig] = useState(null);

  // Load matches from localStorage or props or api fallback
  const matches = propMatches || (() => {
    const saved = localStorage.getItem("livestrike_matches");
    return saved ? JSON.parse(saved) : api.getMatches();
  })();

  const match = matches.find(m => m.id === matchId);

  // Handle case when match is not found
  if (!match) {
    return (
      <div className={styles.notFoundContainer}>
        <div className={styles.notFoundCard}>
          <AlertCircle size={48} className="text-rose-500 mb-4" />
          <h2 className="text-xl font-bold mb-2">Match Not Found</h2>
          <p className="text-sm text-slate-400 mb-6">The match you are looking for does not exist or has been removed.</p>
          <button className={styles.backBtn} onClick={onNavigateHome}>
            <ArrowLeft size={16} />
            <span>Go to Home</span>
          </button>
        </div>
      </div>
    );
  }

  // Get enriched details
  const getEnrichedDetails = (m) => {
    const isCricket = m.sport === "cricket";
    const isFootball = m.sport === "football";

    const dateStr = m.date || "01-02-2026, 01:42 AM";
    const venueStr = m.venue || (isCricket ? "Nashik Sports Arena" : isFootball ? "Santiago Bernabéu, Madrid" : "Lakeside Stadium");
    const umpiresStr = m.umpires || (isCricket ? "GodL Dragon & Nitin Menon" : "Richard Kettleborough");
    const scorersStr = m.scorers || "SONAWANE NILESH KIRAN";
    const refereeStr = m.referee || "GodL Dragon";
    const tossStr = m.toss || `${m.teams.team2.name} Elected To BAT`;

    const venueStats = m.venueStats || {
      firstInning: {
        runs: isCricket ? "178" : "1.4",
        wickets: isCricket ? "6" : "0.2",
        sr: isCricket ? "139.87" : "85%"
      },
      secondInning: {
        runs: isCricket ? "165" : "1.1",
        wickets: isCricket ? "5" : "0.3",
        sr: isCricket ? "128.50" : "79%"
      }
    };

    return {
      date: dateStr,
      venue: venueStr,
      umpires: umpiresStr,
      scorers: scorersStr,
      referee: refereeStr,
      toss: tossStr,
      venueStats
    };
  };

  const infoDetails = getEnrichedDetails(match);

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
      default:
        triggerAlert(title, `Action trigger: ${actionName}`, "info");
        break;
    }
  };

  const handleCopyShareLink = () => {
    const currentUrl = window.location.href;
    navigator.clipboard.writeText(currentUrl).then(() => {
      triggerAlert("Link Copied!", "Share link copied successfully to your clipboard.", "success");
    });
  };

  // Helper: Get Sport Icon
  const getSportIcon = (sport) => {
    switch (sport) {
      case "cricket": return <Flame className="text-rose-500" size={18} />;
      case "football": return <Trophy className="text-amber-500" size={18} />;
      case "chess": return <Crown className="text-yellow-400" size={18} />;
      case "basketball": return <Trophy className="text-orange-500" size={18} />;
      case "volleyball": return <Activity className="text-sky-500" size={18} />;
      default: return <Zap className="text-indigo-400" size={18} />;
    }
  };

  // Helper Cricket Stats Parser
  const parseCricketStats = (m) => {
    const team1Players = m.squads?.team1 || [];
    const team2Players = m.squads?.team2 || [];

    const parseBatting = (player) => {
      const s = player.stats || "";
      if (s.toLowerCase().includes("did not bat")) {
        return { name: player.name, role: player.role, status: "Did not bat", runs: "-", balls: "-", fours: "-", sixes: "-", sr: "-" };
      }
      const batMatch = s.match(/(\d+)(\*?)\((\d+)\)/);
      if (batMatch) {
        const runs = parseInt(batMatch[1]);
        const isNotOut = batMatch[2] === "*";
        const balls = parseInt(batMatch[3]);
        const sr = balls > 0 ? ((runs / balls) * 100).toFixed(1) : "0.0";
        const fours = Math.floor(runs * 0.08); // Mocked details for professional scorecard
        const sixes = Math.floor(runs * 0.04);
        return {
          name: player.name,
          role: player.role,
          status: isNotOut ? "not out" : "out",
          runs,
          balls,
          fours,
          sixes,
          sr,
          isNotOut
        };
      }
      return null;
    };

    const parseBowling = (player) => {
      const s = player.stats || "";
      const bowlMatch = s.match(/(\d+)\/(\d+)\s*\((\d+\.?\d*)\s*overs?\)/i) || s.match(/(\d+)\/(\d+)\s*\((\d+\.?\d*)\s*ov\)/i);
      if (bowlMatch) {
        const wickets = parseInt(bowlMatch[1]);
        const runs = parseInt(bowlMatch[2]);
        const overs = parseFloat(bowlMatch[3]);
        const econ = overs > 0 ? (runs / overs).toFixed(2) : "0.00";
        const maidens = Math.floor(overs * 0.1);
        return {
          name: player.name,
          role: player.role,
          overs: overs.toFixed(1),
          maidens,
          runs,
          wickets,
          econ
        };
      }
      return null;
    };

    const team1Batting = team1Players.map(parseBatting).filter(Boolean);
    const team2Bowling = team2Players.map(parseBowling).filter(Boolean);

    const team2Batting = team2Players.map(parseBatting).filter(Boolean);
    const team1Bowling = team1Players.map(parseBowling).filter(Boolean);

    return {
      team1Innings: {
        batting: team1Batting,
        bowling: team2Bowling,
        battingTeam: m.teams.team1.name,
        bowlingTeam: m.teams.team2.name,
        score: m.teams.team1.score,
        overs: m.teams.team1.overs
      },
      team2Innings: {
        batting: team2Batting,
        bowling: team1Bowling,
        battingTeam: m.teams.team2.name,
        bowlingTeam: m.teams.team1.name,
        score: m.teams.team2.score,
        overs: m.teams.team2.overs
      }
    };
  };

  // Helper Football Stats
  const getFootballStats = (m) => {
    const isMadridDerby = m.teams.team1.short === "RMA";
    return [
      { label: "Possession", team1: isMadridDerby ? 55 : 50, team2: isMadridDerby ? 45 : 50, suffix: "%" },
      { label: "Total Shots", team1: isMadridDerby ? 14 : 10, team2: isMadridDerby ? 10 : 10 },
      { label: "Shots on Target", team1: isMadridDerby ? 6 : 4, team2: isMadridDerby ? 4 : 4 },
      { label: "Corner Kicks", team1: isMadridDerby ? 7 : 5, team2: isMadridDerby ? 4 : 5 },
      { label: "Fouls", team1: isMadridDerby ? 9 : 12, team2: isMadridDerby ? 13 : 12 },
      { label: "Yellow Cards", team1: isMadridDerby ? 1 : 2, team2: isMadridDerby ? 3 : 2 },
      { label: "Red Cards", team1: 0, team2: isMadridDerby ? 1 : 0 }
    ];
  };

  // Helper Volleyball sets
  const getVolleyballSets = (m) => {
    const parseScore = (str) => {
      const matchSets = str.match(/\(([^)]+)\)/);
      return matchSets ? matchSets[1].split(",").map(s => parseInt(s.trim())) : [];
    };
    const s1 = parseScore(m.teams.team1.score);
    const s2 = parseScore(m.teams.team2.score);
    const rows = [];
    const maxS = Math.max(s1.length, s2.length);
    for (let i = 0; i < maxS; i++) {
      rows.push({
        setNumber: i + 1,
        team1: s1[i] || 0,
        team2: s2[i] || 0
      });
    }
    return rows;
  };

  // Render Chessboard
  const renderChessboard = () => {
    const board = [];
    const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    const pieces = {
      'e8': '♚', 'g2': '♔', 'h2': '♜', 'f3': '♞', 'e4': '♟', 'd5': '♙'
    };
    for (let r = 8; r >= 1; r--) {
      for (let c = 0; c < 8; c++) {
        const isDark = (r + c) % 2 === 0;
        const square = `${files[c]}${r}`;
        board.push(
          <div
            key={square}
            className={`${styles.chessSquare} ${isDark ? styles.darkSquare : styles.lightSquare}`}
          >
            {pieces[square] && <span className={styles.chessPiece}>{pieces[square]}</span>}
            {c === 0 && <span className={styles.chessRankLabel}>{r}</span>}
            {r === 1 && <span className={styles.chessFileLabel}>{files[c]}</span>}
          </div>
        );
      }
    }
    return <div className={styles.chessboardGrid}>{board}</div>;
  };

  // Detect active batsmen and bowlers for live widget (Cricket)
  let activeBatsmen = [];
  let activeBowler = null;
  if (match.sport === "cricket") {
    const parsed = parseCricketStats(match);
    // Find active batsmen in CSK (Team 1)
    activeBatsmen = parsed.team1Innings.batting.filter(b => b.isNotOut);
    // Find bowlers in MI (Team 2)
    const bowlers = parsed.team1Innings.bowling;
    if (bowlers.length > 0) {
      activeBowler = bowlers[bowlers.length - 1]; // Current active bowler
    }
  }

  return (
    <div className={styles.pageContainer}>
      {/* Navbar */}
      <Navbar
        searchTerm=""
        onSearchChange={() => { }}
        onToggleSidebar={() => setIsSidebarOpen(true)}
        onOpenGetApp={() => triggerAlert("Get LiveStrike App", "LiveStrike Native App is cooking on Play Store & Apple iOS. Scan our codes to gain extreme performance gains!", "success")}
        isDarkMode={isDarkMode}
        onToggleDarkMode={onToggleDarkMode}
        currentUser={currentUser}
      />

      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onMenuAction={handleMenuAction}
        currentUser={currentUser}
        onNavigateTo={onNavigateTo}
        onSignOut={onSignOut}
      />

      {/* Main Content */}
      <main className={styles.mainContent}>
        {/* Breadcrumb Row */}
        <div className={styles.breadcrumbRow}>
          <div className={styles.breadcrumb}>
            <button className={styles.backHomeBtn} onClick={onNavigateHome}>
              <ArrowLeft size={16} />
              <span>Dashboard</span>
            </button>
            <ChevronRight size={14} className={styles.breadcrumbSlash} />
            <span className={styles.breadcrumbCurrent}>{match.league}</span>
          </div>

          <div className={styles.actionButtons}>
            <button
              className={styles.actionBtn}
              onClick={() => handleMenuAction("share", "Share Match")}
              title="Share match details"
            >
              <Share2 size={15} />
              <span>Share</span>
            </button>
            <button
              className={styles.actionBtn}
              onClick={() => triggerAlert("Live Stream", "Live streaming is starting shortly. TV coverage is powered by LiveStrike Broadcasts.", "info")}
            >
              <Tv size={15} />
              <span>Watch Live</span>
            </button>
          </div>
        </div>

        {/* Premium Match Hero Banner */}
        <div className={styles.heroSection}>
          <div className={styles.heroGlow} />

          <div className={styles.heroHeader}>
            <div className={styles.leagueTag}>
              {getSportIcon(match.sport)}
              <span>{match.league} {match.matchNumber ? `• ${match.matchNumber}` : ""}</span>
            </div>
            <div className={`${styles.statusBadge} ${styles[match.status]}`}>
              {match.status === "live" && <span className={styles.pulseDot} />}
              <span>{match.status.toUpperCase()}</span>
            </div>
          </div>

          {/* Core Score Panel */}
          <div className={styles.scoresGrid}>
            {/* Team 1 Panel */}
            <div className={`${styles.teamBlock} ${match.status === "live" && match.sport === "cricket" ? styles.liveGlowTeam : ""}`}>
              <div className={styles.logoWrapper}>
                <TeamLogo shortName={match.teams.team1.short} name={match.teams.team1.name} />
              </div>
              <h3 className={styles.teamName}>{match.teams.team1.name}</h3>
              <div className={styles.scoreRow}>
                <span className={styles.scoreNumber}>{match.teams.team1.score}</span>
                {match.teams.team1.overs && (
                  <span className={styles.oversText}>({match.teams.team1.overs} ov)</span>
                )}
              </div>
            </div>

            {/* VS Circle */}
            <div className={styles.vsDivider}>
              <div className={styles.vsCircle}>VS</div>
            </div>

            {/* Team 2 Panel */}
            <div className={styles.teamBlock}>
              <div className={styles.logoWrapper}>
                <TeamLogo shortName={match.teams.team2.short} name={match.teams.team2.name} />
              </div>
              <h3 className={styles.teamName}>{match.teams.team2.name}</h3>
              <div className={styles.scoreRow}>
                <span className={styles.scoreNumber}>{match.teams.team2.score}</span>
                {match.teams.team2.overs && (
                  <span className={styles.oversText}>({match.teams.team2.overs} ov)</span>
                )}
              </div>
            </div>
          </div>

          {/* Real-time Ticker Metrics Bar */}
          <div className={styles.metricsBar}>
            <div className={styles.statusCommentary}>
              <Sparkles size={16} className={styles.sparkleIcon} />
              <span>{match.note || "Match updates ticking in real-time."}</span>
            </div>
            <div className={styles.subMetrics}>
              {match.crr && (
                <div className={styles.metricItem}>
                  <span className={styles.metricLabel}>CRR</span>
                  <span className={styles.metricValue}>{match.crr}</span>
                </div>
              )}
              {match.rr && (
                <div className={styles.metricItem}>
                  <span className={styles.metricLabel}>REQ</span>
                  <span className={styles.metricValue}>{match.rr}</span>
                </div>
              )}
              <div className={styles.metricItem}>
                <Eye size={13} className="text-slate-400" />
                <span className={styles.metricValue}>2,480 Watching</span>
              </div>
            </div>
          </div>
        </div>

        {/* Cricket Active Batter/Bowler Crease HUD */}
        {match.sport === "cricket" && match.status === "live" && activeBatsmen.length > 0 && (
          <div className={styles.creaseHud}>
            <div className={styles.creaseHudTitle}>
              <span className={styles.pulseDot} />
              <span>AT THE CREASE</span>
            </div>
            <div className={styles.creaseHudGrid}>
              <div className={styles.hudBatters}>
                {activeBatsmen.map((b, idx) => (
                  <div key={idx} className={styles.hudPlayerRow}>
                    <span className={styles.hudDotActive} />
                    <span className={styles.hudPlayerName}>{b.name}</span>
                    <span className={styles.hudPlayerStats}>{b.runs}* <small>({b.balls})</small></span>
                    <span className={styles.hudPlayerMiniStats}>4s: {b.fours} | 6s: {b.sixes} | SR: {b.sr}</span>
                  </div>
                ))}
              </div>
              <div className={styles.hudBowler}>
                {activeBowler && (
                  <div className={styles.hudPlayerRow}>
                    <span className={styles.hudLabel}>Bowling:</span>
                    <span className={styles.hudPlayerName}>{activeBowler.name}</span>
                    <span className={styles.hudPlayerStats}>{activeBowler.wickets}/{activeBowler.runs} <small>({activeBowler.overs} ov)</small></span>
                    <span className={styles.hudPlayerMiniStats}>Econ: {activeBowler.econ}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Tab Control Bar */}
        <div className={styles.tabContainer}>
          <div className={styles.tabs}>
            {[
              { id: "info", label: "Info" },
              { id: "live", label: "Live Commentary" },
              { id: "scoreboard", label: "Scorecard" },
              { id: "squad", label: "Squad Roster" }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`${styles.tabBtn} ${activeTab === tab.id ? styles.activeTabBtn : ""}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Tab Body */}
        <div className={styles.tabBody}>

          {/* TAB 1: INFO */}
          {activeTab === "info" && (
            <div className={styles.infoTabGrid}>
              <div className={styles.detailsCard}>
                <h4 className={styles.sectionTitle}>Match Information</h4>
                <div className={styles.detailsList}>
                  <div className={styles.detailRow}>
                    <div className={styles.detailLabelCol}>
                      <Calendar size={15} />
                      <span>Date & Time</span>
                    </div>
                    <div className={styles.detailValCol}>{infoDetails.date}</div>
                  </div>

                  <div className={styles.detailRow}>
                    <div className={styles.detailLabelCol}>
                      <MapPin size={15} />
                      <span>Venue</span>
                    </div>
                    <div className={styles.detailValCol}>{infoDetails.venue}</div>
                  </div>

                  <div className={styles.detailRow}>
                    <div className={styles.detailLabelCol}>
                      <Shield size={15} />
                      <span>Match Matchup</span>
                    </div>
                    <div className={styles.detailValCol}>
                      {match.teams.team1.name} <span className="text-rose-500 font-bold">vs</span> {match.teams.team2.name}
                    </div>
                  </div>

                  <div className={styles.detailRow}>
                    <div className={styles.detailLabelCol}>
                      <Users size={15} />
                      <span>Officials</span>
                    </div>
                    <div className={styles.detailValCol}>
                      Umpires: {infoDetails.umpires} <br />
                      Referee: {infoDetails.referee}
                    </div>
                  </div>

                  <div className={styles.detailRow}>
                    <div className={styles.detailLabelCol}>
                      <BookOpen size={15} />
                      <span>Scorer</span>
                    </div>
                    <div className={styles.detailValCol}>{infoDetails.scorers}</div>
                  </div>

                  <div className={styles.detailRow}>
                    <div className={styles.detailLabelCol}>
                      <Coins size={15} />
                      <span>Toss Status</span>
                    </div>
                    <div className={`${styles.detailValCol} text-rose-500 font-bold`}>
                      {infoDetails.toss}
                    </div>
                  </div>
                </div>
              </div>

              {/* Venue Stats Card */}
              <div className={styles.venueStatsCard}>
                <h4 className={styles.sectionTitle}>Venue Statistics</h4>
                <div className={styles.inningStatsGrid}>
                  <div className={styles.inningBox}>
                    <div className={styles.inningHeader}>
                      <span>1st Innings Performance</span>
                      <small className="text-slate-400">[{match.teams.team1.short}]</small>
                    </div>
                    <div className={styles.statMetricRow}>
                      <div className={styles.statMetric}>
                        <span className={styles.statVal}>{infoDetails.venueStats.firstInning.runs}</span>
                        <span className={styles.statLabel}>Avg Score</span>
                      </div>
                      <div className={styles.statMetric}>
                        <span className={styles.statVal}>{infoDetails.venueStats.firstInning.wickets}</span>
                        <span className={styles.statLabel}>Avg Wickets</span>
                      </div>
                      <div className={styles.statMetric}>
                        <span className={styles.statVal}>{infoDetails.venueStats.firstInning.sr}</span>
                        <span className={styles.statLabel}>Win Ratio</span>
                      </div>
                    </div>
                  </div>

                  <div className={styles.inningBox}>
                    <div className={styles.inningHeader}>
                      <span>2nd Innings Performance</span>
                      <small className="text-slate-400">[{match.teams.team2.short}]</small>
                    </div>
                    <div className={styles.statMetricRow}>
                      <div className={styles.statMetric}>
                        <span className={styles.statVal}>{infoDetails.venueStats.secondInning.runs}</span>
                        <span className={styles.statLabel}>Avg Score</span>
                      </div>
                      <div className={styles.statMetric}>
                        <span className={styles.statVal}>{infoDetails.venueStats.secondInning.wickets}</span>
                        <span className={styles.statLabel}>Avg Wickets</span>
                      </div>
                      <div className={styles.statMetric}>
                        <span className={styles.statVal}>{infoDetails.venueStats.secondInning.sr}</span>
                        <span className={styles.statLabel}>Win Ratio</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {/* Ad Banner */}
          <div className={styles.adBanner}>
            <div className={styles.adTag}>SPONSOR AD</div>
            <div className={styles.adTitle}>Upgrade to LiveStrike Premium Pro</div>
            <p className={styles.adText}>Experience 0.1s score sync, zero advertisements, and custom team notification sounds.</p>
            <button
              onClick={() => triggerAlert("LiveStrike Premium", "Premium subscription portal is opening soon. Stay tuned!", "success")}
              className={styles.adSubscribeBtn}
            >
              Go Ad-Free
            </button>
          </div>

          {/* TAB 2: LIVE COMMENTARY */}
          {activeTab === "live" && (
            <div className={styles.liveTimeline}>
              <div className={styles.liveHeader}>
                <h4 className={styles.sectionTitle}>Ball-by-Ball Live Events</h4>
                <div className={styles.audioWidget}>
                  <button
                    className={styles.audioBtn}
                    onClick={() => triggerAlert("Audio Commentary", "Audio broadcasts are synced with match events.", "info")}
                  >
                    <Volume2 size={14} />
                    <span>Listen Live</span>
                  </button>
                </div>
              </div>

              {match.timeline && match.timeline.length > 0 ? (
                <div className={styles.timelineList}>
                  {match.timeline.map((item) => {
                    const isWicket = item.type === "wicket" || item.event?.toLowerCase().includes("wicket");
                    const isBoundary = item.type === "boundary" || ["six", "four", "goal"].some(b => item.event?.toLowerCase().includes(b));

                    let timelineClass = styles.timelineCard;
                    let badgeClass = styles.timelineBadgeNormal;

                    if (isWicket) {
                      timelineClass = `${styles.timelineCard} ${styles.wicketBorder}`;
                      badgeClass = styles.timelineBadgeWicket;
                    } else if (isBoundary) {
                      timelineClass = `${styles.timelineCard} ${styles.boundaryBorder}`;
                      badgeClass = styles.timelineBadgeBoundary;
                    }

                    return (
                      <div key={item.id} className={timelineClass}>
                        <div className={styles.timelineHeader}>
                          <span className={styles.overIndicator}>
                            {match.sport === "football" ? `Time: ${item.over}` : `Over ${item.over}`}
                          </span>
                          <span className={`${styles.eventBadge} ${badgeClass}`}>
                            {item.event}
                          </span>
                        </div>
                        <p className={styles.timelineText}>{item.desc}</p>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className={styles.emptyState}>
                  <Activity size={36} className="text-slate-500 mb-2 animate-pulse" />
                  <p>Connecting to match feeds... Live commentary will commence shortly.</p>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: SCORECARD */}
          {activeTab === "scoreboard" && (
            <div className={styles.scoreboardTab}>

              {/* Cricket Scorecard */}
              {match.sport === "cricket" && (() => {
                const parsed = parseCricketStats(match);
                return (
                  <div>
                    {/* Innings Toggle Buttons */}
                    <div className={styles.inningsToggleBar}>
                      <button
                        className={`${styles.inningsToggleBtn} ${activeInningsTab === "team1" ? styles.activeInningsBtn : ""}`}
                        onClick={() => setActiveInningsTab("team1")}
                      >
                        {parsed.team1Innings.battingTeam} Innings
                      </button>
                      <button
                        className={`${styles.inningsToggleBtn} ${activeInningsTab === "team2" ? styles.activeInningsBtn : ""}`}
                        onClick={() => setActiveInningsTab("team2")}
                      >
                        {parsed.team2Innings.battingTeam} Innings
                      </button>
                    </div>

                    {/* Active Innings Render */}
                    {activeInningsTab === "team1" ? (
                      <div className={styles.inningsScorecard}>
                        <div className={styles.inningsTitleRow}>
                          <h5>{parsed.team1Innings.battingTeam} Scorecard</h5>
                          <span className={styles.inningsHeaderScore}>{parsed.team1Innings.score} <small>({parsed.team1Innings.overs} ov)</small></span>
                        </div>

                        {/* Batting Table */}
                        <div className={styles.tableResponsive}>
                          <table className={styles.scoreTable}>
                            <thead>
                              <tr>
                                <th>Batter</th>
                                <th>Status</th>
                                <th className="text-center">R</th>
                                <th className="text-center">B</th>
                                <th className="text-center">4s</th>
                                <th className="text-center">6s</th>
                                <th className="text-center">SR</th>
                              </tr>
                            </thead>
                            <tbody>
                              {parsed.team1Innings.batting.map((player, index) => (
                                <tr key={index}>
                                  <td>
                                    <span className={styles.batterName}>{player.name}</span>
                                    <small className={styles.batterRole}>{player.role}</small>
                                  </td>
                                  <td className={player.status === "not out" ? "text-accent-live font-semibold" : "text-slate-400"}>
                                    {player.status === "not out" ? "not out" : player.status === "did not bat" ? "Did not bat" : "c Hardik b Bumrah"}
                                  </td>
                                  <td className="text-center font-bold">{player.runs}</td>
                                  <td className="text-center text-slate-400">{player.balls}</td>
                                  <td className="text-center text-slate-400">{player.fours}</td>
                                  <td className="text-center text-slate-400">{player.sixes}</td>
                                  <td className="text-center text-slate-300 font-semibold">{player.sr}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        {/* Bowling Table */}
                        <div className={styles.inningsTitleRow} style={{ marginTop: "24px" }}>
                          <h5>{parsed.team1Innings.bowlingTeam} Bowling</h5>
                        </div>
                        <div className={styles.tableResponsive}>
                          <table className={styles.scoreTable}>
                            <thead>
                              <tr>
                                <th>Bowler</th>
                                <th className="text-center">O</th>
                                <th className="text-center">M</th>
                                <th className="text-center">R</th>
                                <th className="text-center">W</th>
                                <th className="text-center">Econ</th>
                              </tr>
                            </thead>
                            <tbody>
                              {parsed.team1Innings.bowling.map((player, index) => (
                                <tr key={index}>
                                  <td>
                                    <span className={styles.batterName}>{player.name}</span>
                                    <small className={styles.batterRole}>{player.role}</small>
                                  </td>
                                  <td className="text-center">{player.overs}</td>
                                  <td className="text-center">{player.maidens}</td>
                                  <td className="text-center">{player.runs}</td>
                                  <td className="text-center font-bold text-rose-500">{player.wickets}</td>
                                  <td className="text-center text-slate-300">{player.econ}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    ) : (
                      <div className={styles.inningsScorecard}>
                        <div className={styles.inningsTitleRow}>
                          <h5>{parsed.team2Innings.battingTeam} Scorecard</h5>
                          <span className={styles.inningsHeaderScore}>{parsed.team2Innings.score} <small>({parsed.team2Innings.overs} ov)</small></span>
                        </div>

                        {/* Batting Table */}
                        <div className={styles.tableResponsive}>
                          <table className={styles.scoreTable}>
                            <thead>
                              <tr>
                                <th>Batter</th>
                                <th>Status</th>
                                <th className="text-center">R</th>
                                <th className="text-center">B</th>
                                <th className="text-center">4s</th>
                                <th className="text-center">6s</th>
                                <th className="text-center">SR</th>
                              </tr>
                            </thead>
                            <tbody>
                              {parsed.team2Innings.batting.map((player, index) => (
                                <tr key={index}>
                                  <td>
                                    <span className={styles.batterName}>{player.name}</span>
                                    <small className={styles.batterRole}>{player.role}</small>
                                  </td>
                                  <td className={player.status === "not out" ? "text-accent-live font-semibold" : "text-slate-400"}>
                                    {player.status === "not out" ? "not out" : player.status === "did not bat" ? "Did not bat" : "c Jadeja b Ravindra"}
                                  </td>
                                  <td className="text-center font-bold">{player.runs}</td>
                                  <td className="text-center text-slate-400">{player.balls}</td>
                                  <td className="text-center text-slate-400">{player.fours}</td>
                                  <td className="text-center text-slate-400">{player.sixes}</td>
                                  <td className="text-center text-slate-300 font-semibold">{player.sr}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        {/* Bowling Table */}
                        <div className={styles.inningsTitleRow} style={{ marginTop: "24px" }}>
                          <h5>{parsed.team2Innings.bowlingTeam} Bowling</h5>
                        </div>
                        <div className={styles.tableResponsive}>
                          <table className={styles.scoreTable}>
                            <thead>
                              <tr>
                                <th>Bowler</th>
                                <th className="text-center">O</th>
                                <th className="text-center">M</th>
                                <th className="text-center">R</th>
                                <th className="text-center">W</th>
                                <th className="text-center">Econ</th>
                              </tr>
                            </thead>
                            <tbody>
                              {parsed.team2Innings.bowling.map((player, index) => (
                                <tr key={index}>
                                  <td>
                                    <span className={styles.batterName}>{player.name}</span>
                                    <small className={styles.batterRole}>{player.role}</small>
                                  </td>
                                  <td className="text-center">{player.overs}</td>
                                  <td className="text-center">{player.maidens}</td>
                                  <td className="text-center">{player.runs}</td>
                                  <td className="text-center font-bold text-rose-500">{player.wickets}</td>
                                  <td className="text-center text-slate-300">{player.econ}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* Football Match Scorecard */}
              {match.sport === "football" && (
                <div className={styles.footballScorecard}>
                  <h5 className={styles.inningsTitle}>Match Statistics Details</h5>
                  <div className={styles.footballStatsCard}>
                    {getFootballStats(match).map((stat, idx) => {
                      const total = stat.team1 + stat.team2;
                      const percentage1 = total > 0 ? (stat.team1 / total) * 100 : 50;
                      const percentage2 = total > 0 ? (stat.team2 / total) * 100 : 50;

                      return (
                        <div key={idx} className={styles.statProgressRow}>
                          <div className={styles.statProgressLabels}>
                            <span className={styles.statProgressVal}>{stat.team1}{stat.suffix || ""}</span>
                            <span className={styles.statProgressLabel}>{stat.label}</span>
                            <span className={styles.statProgressVal}>{stat.team2}{stat.suffix || ""}</span>
                          </div>
                          <div className={styles.statProgressBarWrapper}>
                            <div
                              className={styles.statProgressBarLeft}
                              style={{ width: `${percentage1}%` }}
                            />
                            <div
                              className={styles.statProgressBarRight}
                              style={{ width: `${percentage2}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Goal Scorers list */}
                  <h5 className={styles.inningsTitle} style={{ marginTop: "24px" }}>Goal Events Roster</h5>
                  <div className={styles.footballGoalsBox}>
                    <div className={styles.goalsCol}>
                      <span className={styles.goalsTeamLabel}>{match.teams.team1.name}</span>
                      {match.squads?.team1?.filter(p => p.stats?.toLowerCase().includes("goal")).map((p, i) => (
                        <div key={i} className={styles.goalScorerRow}>
                          <Trophy size={12} className="text-amber-500" />
                          <span>{p.name} ({p.stats})</span>
                        </div>
                      ))}
                    </div>
                    <div className={styles.goalsDivider} />
                    <div className={styles.goalsCol}>
                      <span className={styles.goalsTeamLabel}>{match.teams.team2.name}</span>
                      {match.squads?.team2?.filter(p => p.stats?.toLowerCase().includes("goal")).map((p, i) => (
                        <div key={i} className={styles.goalScorerRow}>
                          <Trophy size={12} className="text-amber-500" />
                          <span>{p.name} ({p.stats})</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Chess Match Scorecard */}
              {match.sport === "chess" && (
                <div className={styles.chessScorecard}>
                  <h5 className={styles.inningsTitle}>Game Board Layout & Move Log</h5>
                  <div className={styles.chessLayoutGrid}>
                    <div className={styles.chessBoardWrapper}>
                      {renderChessboard()}
                    </div>
                    <div className={styles.chessMovesWrapper}>
                      <h6>Move History List</h6>
                      <div className={styles.chessMovesList}>
                        {match.timeline?.map((t, idx) => (
                          <div key={idx} className={styles.chessMoveRow}>
                            <span className={styles.chessMoveIndex}>{idx + 1}.</span>
                            <span className={styles.chessMoveTime}>{t.over}</span>
                            <span className={styles.chessMoveDesc}>
                              <strong>{t.event}:</strong> {t.desc}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Volleyball Match Scorecard */}
              {match.sport === "volleyball" && (
                <div className={styles.volleyballScorecard}>
                  <h5 className={styles.inningsTitle}>Set-by-Set Results Grid</h5>
                  <div className={styles.tableResponsive}>
                    <table className={styles.scoreTable}>
                      <thead>
                        <tr>
                          <th>Team</th>
                          {getVolleyballSets(match).map((set) => (
                            <th key={set.setNumber} className="text-center">Set {set.setNumber}</th>
                          ))}
                          <th className="text-center font-bold">Total Sets</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="font-bold">{match.teams.team1.name}</td>
                          {getVolleyballSets(match).map((set, idx) => (
                            <td key={idx} className="text-center text-slate-300">{set.team1}</td>
                          ))}
                          <td className="text-center font-bold text-rose-500">{match.teams.team1.score.split(" ")[0]}</td>
                        </tr>
                        <tr>
                          <td className="font-bold">{match.teams.team2.name}</td>
                          {getVolleyballSets(match).map((set, idx) => (
                            <td key={idx} className="text-center text-slate-300">{set.team2}</td>
                          ))}
                          <td className="text-center font-bold text-slate-300">{match.teams.team2.score.split(" ")[0]}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: SQUAD ROSTER */}
          {activeTab === "squad" && (
            <div className={styles.squadTab}>
              <h4 className={styles.sectionTitle}>Official Team Lineups</h4>

              <div className={styles.squadRosterGrid}>
                {/* Team 1 Squad */}
                <div className={styles.rosterCard}>
                  <div className={styles.rosterHeader}>
                    <div className={styles.rosterTeamName}>{match.teams.team1.name}</div>
                    <span className="text-xs text-rose-500 uppercase tracking-wider font-bold">Lineup</span>
                  </div>
                  <div className={styles.playerList}>
                    {match.squads?.team1?.map((player, index) => {
                      const isCaptain = player.name.includes("(C)");
                      const isWk = player.name.includes("(WK)");

                      return (
                        <div key={index} className={styles.playerRow}>
                          <div className={styles.playerMeta}>
                            <div className={styles.playerNumber}>{index + 1}</div>
                            <div>
                              <div className={styles.fullPlayerName}>
                                <span>{player.name}</span>
                                {isCaptain && <span className={styles.captainBadge}>C</span>}
                                {isWk && <span className={styles.wkBadge}>WK</span>}
                              </div>
                              <div className={styles.fullPlayerRole}>{player.role}</div>
                            </div>
                          </div>
                          <div className={styles.playerStatBadge}>{player.stats}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Team 2 Squad */}
                <div className={styles.rosterCard}>
                  <div className={styles.rosterHeader}>
                    <div className={styles.rosterTeamName}>{match.teams.team2.name}</div>
                    <span className="text-xs text-slate-400 uppercase tracking-wider font-bold">Lineup</span>
                  </div>
                  <div className={styles.playerList}>
                    {match.squads?.team2?.map((player, index) => {
                      const isCaptain = player.name.includes("(C)");
                      const isWk = player.name.includes("(WK)");

                      return (
                        <div key={index} className={styles.playerRow}>
                          <div className={styles.playerMeta}>
                            <div className={styles.playerNumber}>{index + 1}</div>
                            <div>
                              <div className={styles.fullPlayerName}>
                                <span>{player.name}</span>
                                {isCaptain && <span className={styles.captainBadge}>C</span>}
                                {isWk && <span className={styles.wkBadge}>WK</span>}
                              </div>
                              <div className={styles.fullPlayerRole}>{player.role}</div>
                            </div>
                          </div>
                          <div className={styles.playerStatBadge}>{player.stats}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>

      {/* Global Modal Alert Popup */}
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
              className={styles.closeAlertBtn}
              onClick={() => setAlertConfig(null)}
            >
              ×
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
