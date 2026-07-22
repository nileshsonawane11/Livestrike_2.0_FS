import React from "react";
import styles from "./MatchTabs.module.css";

export default function MatchTabs({ activeTab, onChangeTab }) {
  const tabs = [
    { id: "live", label: "LIVE", hasDot: true },
    { id: "upcoming", label: "UPCOMING", hasDot: false },
    { id: "all", label: "ALL", hasDot: false },
    { id: "completed", label: "COMPLETED", hasDot: false }
  ];

  return (
    <section className={styles.filterBar} id="status-filter-tabs">
      <div className={styles.tabsContainer}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onChangeTab(tab.id)}
            className={`${styles.filterTab} ${activeTab === tab.id ? styles.filterTabActive : ""}`}
          >
            {tab.hasDot && tab.id === "live" && (
              <span className={styles.livePulseDot} />
            )}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

