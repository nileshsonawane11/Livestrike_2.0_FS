import React from "react";
import styles from "./SportsFilter.module.css";
import { 
  Flame, 
  Trophy, 
  Swords, 
  Zap, 
  Crown, 
  Dribbble,
  Sparkles,
  Gamepad2
} from "lucide-react";
import { api } from "../../services/api";

const SportIcon = ({ name, size = 16, className = "" }) => {
  switch (name) {
    case "Flame": return <Flame size={size} className={className} />;
    case "Volleyball": return <Dribbble size={size} className={className} />;
    case "Swords": return <Swords size={size} className={className} />;
    case "Footprints": return <Gamepad2 size={size} className={className} />;
    case "Trophy": return <Trophy size={size} className={className} />;
    case "Zap": return <Zap size={size} className={className} />;
    case "Milestone": return <Sparkles size={size} className={className} />;
    case "Crown": return <Crown size={size} className={className} />;
    case "Dribbble": return <Dribbble size={size} className={className} />;
    default: return <Trophy size={size} className={className} />;
  }
};

export default function SportsFilter({ selectedSport, onSelectSport }) {
  const sports = api.getSports();

  return (
    <section className={styles.sportsSection} id="sports-navigation-strip">
      <div className={styles.sportsScroll}>
        <button 
          onClick={() => onSelectSport("all")}
          className={`${styles.sportCard} ${selectedSport === "all" ? styles.sportCardActive : ""}`}
        >
          <div className={styles.iconWrapper}>
            <Trophy size={16} />
          </div>
          <span className={styles.sportLabel}>ALL SPORTS</span>
        </button>
        
        {sports.map((sport) => (
          <button 
            key={sport.id}
            onClick={() => onSelectSport(sport.id)}
            className={`${styles.sportCard} ${selectedSport === sport.id ? styles.sportCardActive : ""}`}
          >
            <div className={styles.iconWrapper}>
              <SportIcon name={sport.icon} />
            </div>
            <span className={styles.sportLabel}>{sport.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
