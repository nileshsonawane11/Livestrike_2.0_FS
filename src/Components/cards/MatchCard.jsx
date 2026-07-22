import React from "react";
import styles from "./MatchCard.module.css";
import { Shield } from "lucide-react";

// Common logo component using Lucide Shield icon for both teams
export const TeamLogo = ({ shortName, name }) => {
  return (
    <div className={styles.commonLogo}>
      <Shield size={16} strokeWidth={2} />
    </div>
  );
};

export default function MatchCard({ match, onClick, isFlashed }) {
  const { id, sport, league, matchNumber, status, typeString, teams, note } = match;
  
  // Status text display
  const isLive = status === "live";
  const isUpcoming = status === "upcoming";
  const isCompleted = status === "completed";
  
  let statusText = "";
  if (isLive) {
    statusText = "LIVE";
  } else if (isUpcoming) {
    statusText = "UPCOMING";
  } else {
    statusText = "FINISHED";
  }

  return (
    <div 
      className={`${styles.card} ${isFlashed ? styles.scoreUpdateFlash : ""} ${isLive ? styles.cardLive : ""}`}
      onClick={() => onClick(match)}
      id={`match-card-${id}`}
    >
      {/* Header Row */}
      <div className={styles.cardHeader}>
        <span className={styles.leagueName}>{league} {matchNumber ? `• ${matchNumber}` : ""}</span>
        <span className={`${styles.statusText} ${styles[status]}`}>
          {isLive && <span className={styles.pulseDot} />}
          {statusText}
        </span>
      </div>

      {/* Main Scoreboard Body */}
      <div className={styles.teamRows}>
        {/* Team 1 Row */}
        <div className={styles.teamRow}>
          <div className={styles.teamInfo}>
            <div className={styles.logoContainer}>
              <TeamLogo shortName={teams.team1.short} name={teams.team1.name} />
            </div>
            <span className={styles.teamName}>{teams.team1.name}</span>
          </div>
          <div className={styles.scoreContainer}>
            <span className={styles.scoreText}>{teams.team1.score}</span>
            {teams.team1.overs && (
              <span className={styles.oversText}>({teams.team1.overs})</span>
            )}
          </div>
        </div>

        {/* Team 2 Row */}
        <div className={styles.teamRow}>
          <div className={styles.teamInfo}>
            <div className={styles.logoContainer}>
              <TeamLogo shortName={teams.team2.short} name={teams.team2.name} />
            </div>
            <span className={styles.teamName}>{teams.team2.name}</span>
          </div>
          <div className={styles.scoreContainer}>
            <span className={styles.scoreText}>{teams.team2.score}</span>
            {teams.team2.overs && (
              <span className={styles.oversText}>({teams.team2.overs})</span>
            )}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className={styles.divider} />

      {/* Footer Row */}
      <div className={styles.cardFooter}>
        <span className={styles.noteText}>{note || "Match details will be updated live"}</span>
        {typeString && <span className={styles.matchFormat}>{typeString}</span>}
      </div>
    </div>
  );
}
