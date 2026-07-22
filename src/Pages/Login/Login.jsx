import React, { useState, useEffect, useRef } from "react";
import {
  Mail, Lock, Eye, EyeOff, Shield, CheckCircle2,
  ArrowLeft, RefreshCw, KeyRound, User, Phone,
  ChevronDown, Zap, TrendingUp, Trophy
} from "lucide-react";
import styles from "./Login.module.css";
import logoImg from "../../assets/logos/logo.png";


export default function Login({ isDarkMode, onToggleDarkMode, onLoginSuccess, onNavigateTo, step = "login" }) {
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Login inputs
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  // Register inputs
  const [regName, setRegName] = useState("");
  const [regUsername, setRegUsername] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirmPassword, setRegConfirmPassword] = useState("");
  const [regSport, setRegSport] = useState("");
  const [regTerms, setRegTerms] = useState(false);

  // OTP inputs
  const [otpValues, setOtpValues] = useState(["", "", "", "", "", ""]);
  const otpRefs = useRef([]);

  // Recovery inputs
  const [recoveryEmail, setRecoveryEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  useEffect(() => {
    setError("");
    setSuccessMsg("");
    setLoading(false);
    const registerSuccess = localStorage.getItem("registerSuccess");
    if (registerSuccess && step === "login") {
      setSuccessMsg(registerSuccess);
      localStorage.removeItem("registerSuccess");
    }
  }, [step]);

  const validateEmail = (emailStr) => /\S+@\S+\.\S+/.test(emailStr);
  const validateMobile = (mobileStr) => /^\+?[0-9]{7,15}$/.test(mobileStr.replace(/\s+/g, ""));

  const handleOtpChange = (index, value) => {
    if (isNaN(value)) return;
    const newOtp = [...otpValues];
    newOtp[index] = value.substring(value.length - 1);
    setOtpValues(newOtp);
    if (value && index < 5) otpRefs.current[index + 1].focus();
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otpValues[index] && index > 0) {
      otpRefs.current[index - 1].focus();
    }
  };

  const handleSignIn = (e) => {
    e.preventDefault();
    setError(""); setSuccessMsg("");
    if (!loginEmail || !loginPassword) { setError("Please fill in all fields."); return; }
    if (!validateEmail(loginEmail)) { setError("Please enter a valid email address."); return; }
    setLoading(true);
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      const defaultUser = { name: "Himanshu Vilas Patil", email: "himanshu@livestrike.com", password: "password123", role: "User", avatar: "H" };
      const foundUser = users.find(u => u.email.toLowerCase() === loginEmail.toLowerCase() && u.password === loginPassword)
        || (defaultUser.email === loginEmail.toLowerCase() && defaultUser.password === loginPassword ? defaultUser : null);
      if (foundUser) {
        if (rememberMe) localStorage.setItem("rememberedEmail", loginEmail);
        else localStorage.removeItem("rememberedEmail");
        localStorage.setItem("currentUser", JSON.stringify(foundUser));
        setSuccessMsg(`Welcome back, ${foundUser.name}! Redirecting…`);
        setTimeout(() => onLoginSuccess(foundUser), 1200);
      } else {
        setError("Invalid credentials. Demo: himanshu@livestrike.com / password123");
        setLoading(false);
      }
    }, 1000);
  };

  const handleRegister = (e) => {
    e.preventDefault(); setError("");
    if (!regName || !regUsername || !regEmail || !regPhone || !regPassword || !regConfirmPassword || !regSport) { setError("Please fill in all fields."); return; }
    if (!validateEmail(regEmail)) { setError("Please enter a valid email address."); return; }
    if (!validateMobile(regPhone)) { setError("Please enter a valid phone number."); return; }
    if (regPassword.length < 6) { setError("Password must be at least 6 characters."); return; }
    if (regPassword !== regConfirmPassword) { setError("Passwords do not match."); return; }
    if (!regTerms) { setError("You must accept the Terms & Conditions."); return; }
    setLoading(true);
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      const emailExists = users.some(u => u.email.toLowerCase() === regEmail.toLowerCase()) || regEmail.toLowerCase() === "himanshu@livestrike.com";
      if (emailExists) { setError("Email already registered. Please sign in."); setLoading(false); return; }
      const newUser = { name: regName, username: regUsername.toLowerCase(), email: regEmail.toLowerCase(), mobile: regPhone, password: regPassword, favoriteSport: regSport, role: "User", avatar: regName.charAt(0).toUpperCase() };
      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));
      setLoading(false);
      onNavigateTo("#/verify-email");
    }, 1000);
  };

  const handleSendRecovery = (e) => {
    e.preventDefault(); setError(""); setSuccessMsg("");
    if (!recoveryEmail || !validateEmail(recoveryEmail)) { setError("Please enter a valid email address."); return; }
    setLoading(true);
    setTimeout(() => {
      setSuccessMsg("Recovery code sent! Check your inbox.");
      setLoading(false);
      setTimeout(() => onNavigateTo("#/verify-otp"), 1000);
    }, 1000);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault(); setError(""); setSuccessMsg("");
    const code = otpValues.join("");
    if (code.length < 6) { setError("Please enter the 6-digit code."); return; }
    setLoading(true);
    setTimeout(() => {
      setSuccessMsg("Verification successful!");
      setLoading(false);
      setTimeout(() => onNavigateTo("#/reset-password"), 1000);
    }, 1000);
  };

  const handleResetPassword = (e) => {
    e.preventDefault(); setError(""); setSuccessMsg("");
    if (!newPassword || newPassword.length < 6) { setError("Password must be at least 6 characters."); return; }
    if (newPassword !== confirmNewPassword) { setError("Passwords do not match."); return; }
    setLoading(true);
    setTimeout(() => {
      setSuccessMsg("Password updated successfully!");
      setLoading(false);
      setTimeout(() => onNavigateTo("#/reset-success"), 1000);
    }, 1000);
  };

  const handleVerifyEmail = (e) => {
    e.preventDefault(); setError(""); setSuccessMsg(""); setLoading(true);
    setTimeout(() => {
      setSuccessMsg("Profile verified!");
      setLoading(false);
      setTimeout(() => onNavigateTo("#/account-success"), 1000);
    }, 1000);
  };

  const getRegPasswordStrength = () => {
    const targetPass = step === "reset-password" ? newPassword : regPassword;
    if (!targetPass) return { text: "", score: 0, color: "" };
    let score = 0;
    if (targetPass.length >= 6) score++;
    if (targetPass.length >= 10) score++;
    if (/[A-Z]/.test(targetPass)) score++;
    if (/[0-9]/.test(targetPass)) score++;
    if (/[^A-Za-z0-9]/.test(targetPass)) score++;
    if (score <= 2) return { text: "Weak", score, color: styles.strengthWeak };
    if (score <= 4) return { text: "Medium", score, color: styles.strengthMedium };
    return { text: "Strong", score, color: styles.strengthStrong };
  };

  const strength = getRegPasswordStrength();

  const getHeaders = () => {
    switch (step) {
      case "register": return { tagline: "New Member", title: "Create your account", sub: "Join LiveStrike and unlock live scores, analytics & more." };
      case "forgot-password": return { tagline: "Account Recovery", title: "Forgot your password?", sub: "No worries. Enter your email and we'll send a recovery code." };
      case "verify-otp": return { tagline: "Verification", title: "Enter your OTP", sub: "We've sent a 6-digit code to your email address." };
      case "reset-password": return { tagline: "Security", title: "Set new password", sub: "Choose a strong password for your account." };
      case "verify-email": return { tagline: "Almost there", title: "Verify your email", sub: "Click below to confirm your email and activate your account." };
      case "reset-success": return { tagline: "All Done", title: "Password updated!", sub: "Your password has been successfully changed." };
      case "account-success": return { tagline: "Welcome", title: "Account created!", sub: "Your LiveStrike account is ready. Let's get started." };
      case "login":
      default: return { tagline: "Sign In", title: "Welcome back", sub: "Sign in to continue following your favourite matches." };
    }
  };

  const headers = getHeaders();

  const renderFormContent = () => {
    switch (step) {
      case "register":
        return (
          <form onSubmit={handleRegister} className={styles.form}>
            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <div className={styles.inputWrapper}>
                  <User size={16} className={styles.inputIcon} />
                  <input type="text" placeholder="Full Name" value={regName} onChange={e => setRegName(e.target.value)} className={styles.inputField} required />
                </div>
              </div>
              <div className={styles.inputGroup}>
                <div className={styles.inputWrapper}>
                  <User size={16} className={styles.inputIcon} />
                  <input type="text" placeholder="Username" value={regUsername} onChange={e => setRegUsername(e.target.value)} className={styles.inputField} required />
                </div>
              </div>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <div className={styles.inputWrapper}>
                  <Mail size={16} className={styles.inputIcon} />
                  <input type="email" placeholder="Email Address" value={regEmail} onChange={e => setRegEmail(e.target.value)} className={styles.inputField} required />
                </div>
              </div>
              <div className={styles.inputGroup}>
                <div className={styles.inputWrapper}>
                  <Phone size={16} className={styles.inputIcon} />
                  <input type="tel" placeholder="Mobile Number" value={regPhone} onChange={e => setRegPhone(e.target.value)} className={styles.inputField} required />
                </div>
              </div>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <div className={styles.inputWrapper}>
                  <Lock size={16} className={styles.inputIcon} />
                  <input type={showPassword ? "text" : "password"} placeholder="Password" value={regPassword} onChange={e => setRegPassword(e.target.value)} className={styles.inputField} required />
                </div>
              </div>
              <div className={styles.inputGroup}>
                <div className={styles.inputWrapper}>
                  <Lock size={16} className={styles.inputIcon} />
                  <input type={showPassword ? "text" : "password"} placeholder="Confirm Password" value={regConfirmPassword} onChange={e => setRegConfirmPassword(e.target.value)} className={styles.inputField} required />
                </div>
              </div>
            </div>

            {regPassword && (
              <div className={styles.strengthBarContainer}>
                <div className={styles.strengthBarBg}>
                  <div className={`${styles.strengthBarFill} ${strength.color}`} style={{ width: `${(strength.score / 5) * 100}%` }} />
                </div>
                <span className={styles.strengthText}>Strength: <strong>{strength.text}</strong></span>
              </div>
            )}

            <div className={styles.inputGroup}>
              <div className={styles.inputWrapper}>
                <ChevronDown size={16} className={styles.inputIcon} style={{ transform: 'rotate(-90deg)' }} />
                <select value={regSport} onChange={e => setRegSport(e.target.value)} className={styles.selectField} required>
                  <option value="" disabled>Favourite Sport</option>
                  {SPORTS_OPTIONS.map(s => <option key={s} value={s.toLowerCase()}>{s}</option>)}
                </select>
                <ChevronDown size={15} className={styles.selectArrow} />
              </div>
            </div>

            <div className={styles.checkboxRow}>
              <label className={styles.checkboxLabel}>
                <input type="checkbox" checked={regTerms} onChange={e => setRegTerms(e.target.checked)} className={styles.checkboxInput} />
                <span className={styles.checkboxCustom} />
                <span className={styles.checkboxText}>
                  I agree to the <button type="button" className={styles.termsLink}>Terms & Conditions</button>
                </span>
              </label>
              <label className={styles.checkboxLabel}>
                <input type="checkbox" checked={showPassword} onChange={e => setShowPassword(e.target.checked)} className={styles.checkboxInput} />
                <span className={styles.checkboxCustom} />
                <span className={styles.checkboxText}>Show passwords</span>
              </label>
            </div>

            <button type="submit" className={styles.submitBtn} disabled={loading}>
              {loading ? <span className={styles.spinner} /> : <span className={styles.submitBtnText}>Create Account</span>}
            </button>

            <div className={styles.divider}><span>or continue with</span></div>

            <div className={styles.socialLogins}>
              <button type="button" className={styles.socialBtn}>
                <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className={styles.socialIcon} />
                Continue with Google
              </button>
            </div>

            <div className={styles.cardFooter}>
              Already have an account?{" "}
              <button type="button" onClick={() => onNavigateTo("#/login")} className={styles.linkText}>Sign in</button>
            </div>
          </form>
        );

      case "forgot-password":
        return (
          <form onSubmit={handleSendRecovery} className={styles.form}>
            <div className={styles.inputGroup}>
              <div className={styles.inputWrapper}>
                <Mail size={16} className={styles.inputIcon} />
                <input type="email" placeholder="Email Address" value={recoveryEmail} onChange={e => setRecoveryEmail(e.target.value)} className={styles.inputField} required />
              </div>
            </div>
            <button type="submit" className={styles.submitBtn} disabled={loading}>
              {loading ? <span className={styles.spinner} /> : <span className={styles.submitBtnText}>Send Recovery Code</span>}
            </button>
            <button type="button" onClick={() => onNavigateTo("#/login")} className={styles.backToSignBtn}>
              <ArrowLeft size={15} /> Back to Sign In
            </button>
          </form>
        );

      case "verify-otp":
        return (
          <form onSubmit={handleVerifyOtp} className={styles.form}>
            <div className={styles.otpGrid}>
              {otpValues.map((val, idx) => (
                <input key={idx} type="text" maxLength="1" value={val}
                  onChange={e => handleOtpChange(idx, e.target.value)}
                  onKeyDown={e => handleOtpKeyDown(idx, e)}
                  ref={el => (otpRefs.current[idx] = el)}
                  className={styles.otpInput}
                />
              ))}
            </div>
            <button type="submit" className={styles.submitBtn} disabled={loading}>
              {loading ? <span className={styles.spinner} /> : <span className={styles.submitBtnText}>Verify Code</span>}
            </button>
            <div className={styles.otpResendRow}>
              Didn't receive it?{" "}
              <button type="button" className={styles.resendLink} onClick={() => { setSuccessMsg("OTP resent!"); setOtpValues(["","","","","",""]); otpRefs.current[0].focus(); }}>
                <RefreshCw size={12} /> Resend OTP
              </button>
            </div>
            <button type="button" onClick={() => onNavigateTo("#/forgot-password")} className={styles.backToSignBtn}>
              <ArrowLeft size={15} /> Edit Email
            </button>
          </form>
        );

      case "reset-password":
        return (
          <form onSubmit={handleResetPassword} className={styles.form}>
            <div className={styles.inputGroup}>
              <div className={styles.inputWrapper}>
                <Lock size={16} className={styles.inputIcon} />
                <input type={showPassword ? "text" : "password"} placeholder="New Password" value={newPassword} onChange={e => setNewPassword(e.target.value)} className={styles.inputField} required />
                <button type="button" className={styles.eyeBtn} onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <div className={styles.inputGroup}>
              <div className={styles.inputWrapper}>
                <Lock size={16} className={styles.inputIcon} />
                <input type={showPassword ? "text" : "password"} placeholder="Confirm New Password" value={confirmNewPassword} onChange={e => setConfirmNewPassword(e.target.value)} className={styles.inputField} required />
              </div>
            </div>
            {newPassword && (
              <div className={styles.strengthBarContainer}>
                <div className={styles.strengthBarBg}>
                  <div className={`${styles.strengthBarFill} ${strength.color}`} style={{ width: `${(strength.score / 5) * 100}%` }} />
                </div>
                <span className={styles.strengthText}>Strength: <strong>{strength.text}</strong></span>
              </div>
            )}
            <button type="submit" className={styles.submitBtn} disabled={loading}>
              {loading ? <span className={styles.spinner} /> : <span className={styles.submitBtnText}>Reset Password</span>}
            </button>
          </form>
        );

      case "verify-email":
        return (
          <form onSubmit={handleVerifyEmail} className={styles.form}>
            <div className={styles.verifyEmailVisual}>
              <KeyRound size={52} className={styles.emailShieldIcon} />
              <p className={styles.verifyEmailHint}>We've sent a verification link to your email address. Click it, or press the button below.</p>
            </div>
            <button type="submit" className={styles.submitBtn} disabled={loading}>
              {loading ? <span className={styles.spinner} /> : <span className={styles.submitBtnText}>Verify Email Address</span>}
            </button>
            <button type="button" onClick={() => setSuccessMsg("Verification link resent successfully.")} className={styles.resendVerificationLink}>
              <RefreshCw size={13} /> Resend verification email
            </button>
          </form>
        );

      case "reset-success":
      case "account-success":
        return (
          <div className={styles.successStep}>
            <div className={styles.successIconWrapper}>
              <CheckCircle2 size={40} className={styles.successCheckmark} />
            </div>
            <button type="button" onClick={() => onNavigateTo("#/login")} className={styles.submitBtn}>
              <span className={styles.submitBtnText}>Sign In to LiveStrike</span>
            </button>
          </div>
        );

      case "login":
      default:
        return (
          <form onSubmit={handleSignIn} className={styles.form}>
            <div className={styles.inputGroup}>
              <div className={styles.inputWrapper}>
                <Mail size={16} className={styles.inputIcon} />
                <input type="email" placeholder="Email address" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} className={styles.inputField} required />
              </div>
            </div>

            <div className={styles.inputGroup}>
              <div className={styles.inputWrapper}>
                <Lock size={16} className={styles.inputIcon} />
                <input type={showPassword ? "text" : "password"} placeholder="Password" value={loginPassword} onChange={e => setLoginPassword(e.target.value)} className={styles.inputField} required />
                <button type="button" className={styles.eyeBtn} onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className={styles.checkboxRow}>
              <label className={styles.checkboxLabel}>
                <input type="checkbox" checked={rememberMe} onChange={e => setRememberMe(e.target.checked)} className={styles.checkboxInput} />
                <span className={styles.checkboxCustom} />
                <span className={styles.checkboxText}>Remember me</span>
              </label>
              <button type="button" onClick={() => onNavigateTo("#/forgot-password")} className={styles.forgotLink}>
                Forgot password?
              </button>
            </div>

            <button type="submit" className={styles.submitBtn} disabled={loading}>
              {loading ? <span className={styles.spinner} /> : <span className={styles.submitBtnText}>Sign In</span>}
            </button>

            <div className={styles.divider}><span>or continue with</span></div>

            <div className={styles.socialLogins}>
              <button type="button" className={styles.socialBtn}>
                <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className={styles.socialIcon} />
                Continue with Google
              </button>
            </div>

            <div className={styles.cardFooter}>
              Don't have an account?{" "}
              <button type="button" onClick={() => onNavigateTo("#/register")} className={styles.linkText}>Create one free</button>
            </div>
          </form>
        );
    }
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

          {/* Hero section */}
          <div className={styles.leftHeroSection}>
            <span className={styles.leftBadge}>
              <span className={styles.leftBadgeDot} />
              Live Sports Platform
            </span>

            <h1 className={styles.leftHeadline}>
             Welcome back ,<br />
              <span className={styles.leftHeadlineAccent}>The game is already on.</span>
            </h1>

            <p className={styles.leftSubtext}>
              Sign in to continue your personalized sports experience with real-time scores, advanced analytics, and the latest updates from every competition.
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
              Real-time scores, analytics & match commentary — built for sports fans.
            </p>
          </div>

          {/* Form header */}
          <div className={styles.formHeader}>
            <p className={styles.formTagline}>{headers.tagline}</p>
            <h1 className={styles.formTitle}>{headers.title}</h1>
            <p className={styles.formSubtitle}>{headers.sub}</p>
          </div>

          {/* Alerts */}
          {error && <div className={styles.alertError}>{error}</div>}
          {successMsg && <div className={styles.alertSuccess}>{successMsg}</div>}

          {/* Animated form content */}
          <div className={styles.stepContentTransition}>
            {renderFormContent()}
          </div>
        </div>
      </div>
    </div>
  );
}