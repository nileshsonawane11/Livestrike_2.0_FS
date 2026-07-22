import React, { useState } from "react";
import {
  User, Phone, Mail, Lock, Eye, EyeOff,
  Briefcase, ChevronDown, Send, CheckCircle2
} from "lucide-react";
import styles from "./Register.module.css";
import logoImg from "../../assets/logos/logo.png";

const ROLES = [
  "Fan / Viewer",
  "Sports Analyst",
  "Coach / Trainer",
  "Journalist / Media",
  "Team Manager",
  "Student",
];

export default function Register({ onNavigateTo }) {
  const [firstName, setFirstName]       = useState("");
  const [lastName, setLastName]         = useState("");
  const [role, setRole]                 = useState("");
  const [phone, setPhone]               = useState("");
  const [email, setEmail]               = useState("");
  const [password, setPassword]         = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [otpSent, setOtpSent]           = useState(false);
  const [otpLoading, setOtpLoading]     = useState(false);
  const [loading, setLoading]           = useState(false);
  const [error, setError]               = useState("");
  const [success, setSuccess]           = useState("");

  /* ── helpers ── */
  const validateEmail  = (v) => /\S+@\S+\.\S+/.test(v);
  const validatePhone  = (v) => /^\+?[0-9]{7,15}$/.test(v.replace(/\s+/g, ""));

  /* Password strength */
  const getStrength = () => {
    if (!password) return { text: "", score: 0, color: "" };
    let s = 0;
    if (password.length >= 6)  s++;
    if (password.length >= 10) s++;
    if (/[A-Z]/.test(password)) s++;
    if (/[0-9]/.test(password)) s++;
    if (/[^A-Za-z0-9]/.test(password)) s++;
    if (s <= 2) return { text: "Weak",   score: s, color: styles.strengthWeak };
    if (s <= 4) return { text: "Medium", score: s, color: styles.strengthMedium };
    return          { text: "Strong", score: s, color: styles.strengthStrong };
  };
  const strength = getStrength();

  /* Send OTP */
  const handleSendOtp = () => {
    setError("");
    if (!email || !validateEmail(email)) {
      setError("Please enter a valid email address first.");
      return;
    }
    setOtpLoading(true);
    setTimeout(() => {
      setOtpLoading(false);
      setOtpSent(true);
      setSuccess("OTP sent! Check your inbox.");
    }, 1200);
  };

  /* Submit */
  const handleSubmit = (e) => {
    e.preventDefault();
    setError(""); setSuccess("");

    if (!firstName || !lastName || !role || !phone || !email || !password || !confirmPassword) {
      setError("Please fill in all fields."); return;
    }
    if (!validateEmail(email))  { setError("Enter a valid email address."); return; }
    if (!validatePhone(phone))  { setError("Enter a valid phone number."); return; }
    if (password.length < 6)    { setError("Password must be at least 6 characters."); return; }
    if (password !== confirmPassword) { setError("Passwords do not match."); return; }

    setLoading(true);
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      const exists = users.some(u => u.email.toLowerCase() === email.toLowerCase())
        || email.toLowerCase() === "himanshu@livestrike.com";
      if (exists) { setError("Email already registered. Please sign in."); setLoading(false); return; }

      const newUser = {
        name: `${firstName} ${lastName}`,
        email: email.toLowerCase(),
        mobile: phone,
        password,
        role: "User",
        roleLabel: role,
        avatar: firstName.charAt(0).toUpperCase(),
      };
      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));
      localStorage.setItem("registerSuccess", "Account created! Please sign in.");
      setLoading(false);
      onNavigateTo("#/login");
    }, 1200);
  };

  return (
    <div className={styles.authPage}>

      {/* ── LEFT PANEL ── */}
      <div className={styles.leftPanel}>
        <div className={styles.dotGrid} />

        <div className={styles.leftContent}>
          {/* Logo */}
          <div className={styles.brand} onClick={() => onNavigateTo("#/")}>
            <img src={logoImg} alt="LiveStrike" className={styles.brandLogo} />
            <span className={styles.brandName}>LiveStrike</span>
          </div>

          {/* Hero */}
          <div className={styles.leftHeroSection}>
            <span className={styles.leftBadge}>
              <span className={styles.leftBadgeDot} />
              Join the Community
            </span>

            <h1 className={styles.leftHeadline}>
              Your sports<br />
              <span className={styles.leftHeadlineAccent}>journey starts here.</span>
            </h1>

            <p className={styles.leftSubtext}>
              Create a free account to get live scores, match analytics, personalized feeds, and much more.
            </p>

            {/* Feature bullets */}
            <div className={styles.featureList}>
              <div className={styles.featureItem}>
                <div className={styles.featureIcon}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                  </svg>
                </div>
                <span className={styles.featureText}>Real-time scores across 12+ sports</span>
              </div>
              <div className={styles.featureItem}>
                <div className={styles.featureIcon}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
                  </svg>
                </div>
                <span className={styles.featureText}>Advanced analytics &amp; dashboards</span>
              </div>
              <div className={styles.featureItem}>
                <div className={styles.featureIcon}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/>
                  </svg>
                </div>
                <span className={styles.featureText}>Personalised match &amp; team feeds</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className={styles.leftStats}>
            <div className={styles.leftStat}>
              <span className={styles.leftStatNum}>50K+</span>
              <span className={styles.leftStatLabel}>Active Users</span>
            </div>
            <div className={styles.leftStat}>
              <span className={styles.leftStatNum}>12</span>
              <span className={styles.leftStatLabel}>Sports</span>
            </div>
            <div className={styles.leftStat}>
              <span className={styles.leftStatNum}>Free</span>
              <span className={styles.leftStatLabel}>Always</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div className={styles.rightPanel}>
        <div className={styles.rightInner}>

          {/* Mobile brand header — logo + name + tagline (mobile only) */}
          <div className={styles.mobileBrandHeader} onClick={() => onNavigateTo("#/")}>
            <div className={styles.mobileBrandRow}>
              <img src={logoImg} alt="LiveStrike" className={styles.mobileBrandLogo} />
              <span className={styles.mobileBrandName}>LiveStrike</span>
            </div>
            <p className={styles.mobileBrandTagline}>
              Create an account and start following your favourite sports, live.
            </p>
          </div>

          {/* Header */}
          <div className={styles.formHeader}>
            <p className={styles.formTagline}>New Member</p>
            <h1 className={styles.formTitle}>Create Account</h1>
            <p className={styles.formSubtitle}>Join LiveStrike today</p>
          </div>

          {/* Alerts */}
          {error   && <div className={styles.alertError}>{error}</div>}
          {success && <div className={styles.alertSuccess}>{success}</div>}

          <form onSubmit={handleSubmit} className={styles.form}>

            {/* 1. Google SSO */}
            <button type="button" className={styles.socialBtn}>
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="Google"
                className={styles.socialIcon}
              />
              Continue with Google
            </button>

            {/* Divider */}
            <div className={styles.divider}><span>or register with email</span></div>

            {/* 2. First Name + Last Name */}
            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <div className={styles.inputWrapper}>
                  <User size={16} className={styles.inputIcon} />
                  <input
                    type="text"
                    placeholder="First Name"
                    value={firstName}
                    onChange={e => setFirstName(e.target.value)}
                    className={styles.inputField}
                  />
                </div>
              </div>
              <div className={styles.inputGroup}>
                <div className={styles.inputWrapper}>
                  <User size={16} className={styles.inputIcon} />
                  <input
                    type="text"
                    placeholder="Last Name"
                    value={lastName}
                    onChange={e => setLastName(e.target.value)}
                    className={styles.inputField}
                  />
                </div>
              </div>
            </div>

            {/* 3. Select Role */}
            <div className={styles.inputGroup}>
              <div className={styles.inputWrapper}>
                <Briefcase size={16} className={styles.inputIcon} />
                <select
                  value={role}
                  onChange={e => setRole(e.target.value)}
                  className={styles.selectField}
                >
                  <option value="" disabled>Select Role</option>
                  {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
                <ChevronDown size={15} className={styles.selectArrow} />
              </div>
            </div>

            {/* 4. Phone Number */}
            <div className={styles.inputGroup}>
              <div className={styles.inputWrapper}>
                <Phone size={16} className={styles.inputIcon} />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className={styles.inputField}
                />
              </div>
            </div>

            {/* 5. Email Address */}
            <div className={styles.inputGroup}>
              <div className={styles.inputWrapper}>
                <Mail size={16} className={styles.inputIcon} />
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={e => { setEmail(e.target.value); setOtpSent(false); }}
                  className={styles.inputField}
                />
              </div>
            </div>

            {/* 6. Password + Confirm Password */}
            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <div className={styles.inputWrapper}>
                  <Lock size={16} className={styles.inputIcon} />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className={styles.inputField}
                  />
                </div>
              </div>
              <div className={styles.inputGroup}>
                <div className={styles.inputWrapper}>
                  <Lock size={16} className={styles.inputIcon} />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    className={styles.inputField}
                  />
                </div>
              </div>
            </div>

            {/* Password strength bar */}
            {password && (
              <div className={styles.strengthBarContainer}>
                <div className={styles.strengthBarBg}>
                  <div
                    className={`${styles.strengthBarFill} ${strength.color}`}
                    style={{ width: `${(strength.score / 5) * 100}%` }}
                  />
                </div>
                <span className={styles.strengthText}>
                  Strength: <strong>{strength.text}</strong>
                </span>
              </div>
            )}

            {/* 7. Show Password */}
            <div className={styles.checkboxRow}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={showPassword}
                  onChange={e => setShowPassword(e.target.checked)}
                  className={styles.checkboxInput}
                />
                <span className={styles.checkboxCustom} />
                <span className={styles.checkboxText}>Show Password</span>
              </label>
            </div>

            {/* 9. Create Account */}
            <button type="submit" className={styles.submitBtn} disabled={loading}>
              {loading ? <span className={styles.spinner} /> : <span className={styles.submitBtnText}>Create Account</span>}
            </button>

          </form>

          {/* Footer */}
          <div className={styles.cardFooter}>
            Already have an account?{" "}
            <button type="button" onClick={() => onNavigateTo("#/login")} className={styles.linkText}>
              Sign in
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}
