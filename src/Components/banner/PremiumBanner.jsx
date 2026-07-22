import React from "react";
import styles from "./PremiumBanner.module.css";
import { Sparkles, ArrowRight } from "lucide-react";

export default function PremiumBanner({ onTriggerAlert }) {
  return (
    <div
      className={styles.adBanner}
      id="ads-header-ticker"
      onClick={() => onTriggerAlert("Get ultimate premium access with LiveStrike Gold offering 0 Ads and unlimited commentary tracks!")}
    >
      <div className={styles.adGlow1} />
      <div className={styles.adGlow2} />
      
      <div className={styles.content}>
        <div className={styles.badge}>
          <Sparkles size={12} className={styles.badgeIcon} />
          <span>LIVESTRIKE PRO</span>
        </div>
        
        <div className={styles.textContent}>
          <h3 className={styles.title}>Unlock 0-Ads & Real-Time Analytics</h3>
          <p className={styles.subtitle}>Claim a FREE VIP Match Pass & instant notification routing by downloading the app today.</p>
        </div>
      </div>
      
      <button className={styles.ctaButton}>
        <span>Upgrade Now</span>
        <ArrowRight size={14} />
      </button>
    </div>
  );
}
