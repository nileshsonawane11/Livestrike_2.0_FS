import React, { useState, useEffect } from "react";
import { 
  ArrowLeft, Edit2, MapPin, Calendar, AlertCircle, 
  Lock, Headphones, Trash2, Check
} from "lucide-react";
import styles from "./Profile.module.css";

const GENDERS = ["Male", "Female", "Other", "Prefer not to say"];
const ROLES = [
  "Fan / Viewer",
  "Sports Analyst",
  "Coach / Trainer",
  "Journalist / Media",
  "Team Manager",
  "Student",
  "Admin"
];

export default function Profile({ currentUser, onNavigateTo, onUserUpdate, onSignOut }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    gender: "",
    contactNo: "",
    role: "",
    place: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (currentUser) {
      const nameParts = (currentUser.name || "").split(" ");
      const fName = nameParts[0] || "";
      const lName = nameParts.slice(1).join(" ") || "";

      setFormData({
        firstName: fName,
        lastName: lName,
        email: currentUser.email || "",
        gender: currentUser.gender || "Male",
        contactNo: currentUser.mobile || currentUser.contactNo || "",
        role: currentUser.roleLabel || currentUser.role || "Admin",
        place: currentUser.place || "",
      });
    }
  }, [currentUser]);

  if (!currentUser) {
    return (
      <div className={styles.container}>
        <div className={styles.unauthorized}>
          <h2>Please log in to view your profile.</h2>
          <button onClick={() => onNavigateTo("#/login")} className={styles.primaryBtn}>
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setError("");
    setSuccess("");

    if (!formData.firstName || !formData.lastName || !formData.email) {
      setError("First Name, Last Name, and Email are required.");
      return;
    }

    const updatedUser = {
      ...currentUser,
      name: `${formData.firstName} ${formData.lastName}`.trim(),
      email: formData.email,
      gender: formData.gender,
      mobile: formData.contactNo,
      contactNo: formData.contactNo,
      roleLabel: formData.role,
      role: formData.role === "Fan / Viewer" ? "User" : (formData.role || "User"),
      place: formData.place,
    };

    // Update in users array
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const updatedUsers = users.map(u => 
      u.email === currentUser.email ? updatedUser : u
    );
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    // Update current user
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));
    if (onUserUpdate) {
      onUserUpdate(updatedUser);
    }

    setSuccess("Profile updated successfully!");
    setIsEditing(false);
  };

  const handleDeleteAccount = () => {
    if (window.confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      const updatedUsers = users.filter(u => u.email !== currentUser.email);
      localStorage.setItem("users", JSON.stringify(updatedUsers));
      
      onSignOut();
      onNavigateTo("#/");
    }
  };

  // Get current date formatted for display if no join date
  const joinDate = currentUser.joinDate || "Joined 13 Nov 2023";

  return (
    <div className={styles.pageWrapper}>
      {/* Red Banner Section */}
      <div className={styles.bannerSection}>
        {/* Banner Controls */}
        <div className={styles.bannerControls}>
          <button onClick={() => onNavigateTo("#/")} className={styles.iconBtn}>
            <ArrowLeft size={20} />
          </button>
          {!isEditing ? (
            <button onClick={() => setIsEditing(true)} className={styles.iconBtn}>
              <Edit2 size={18} />
            </button>
          ) : (
            <button onClick={handleSave} className={`${styles.iconBtn} ${styles.saveIconBtn}`}>
              <Check size={20} />
            </button>
          )}
        </div>

        {/* Profile Info in Banner */}
        <div className={styles.bannerProfileInfo}>
          <div className={styles.avatarLarge}>
            {currentUser.avatar || currentUser.name.charAt(0).toUpperCase()}
          </div>
          <div className={styles.userDetails}>
            <h1 className={styles.userName}>{currentUser.name}</h1>
            <div className={styles.badgesRow}>
              <span className={styles.badgeSolid}>{formData.role || currentUser.role}</span>
              <span className={styles.badgeOutline}>
                <MapPin size={12} /> {formData.place || "Not set"}
              </span>
              <span className={styles.badgeOutline}>
                <Calendar size={12} /> {joinDate}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.contentContainer}>
        {/* Alert Banner */}
        <div className={styles.alertBanner}>
          <AlertCircle size={16} />
          <span>Complete your profile to work as a match official</span>
        </div>

        {error && <div className={styles.alertError}>{error}</div>}
        {success && <div className={styles.alertSuccess}>{success}</div>}

        {/* Form Grid */}
        <div className={styles.formGrid}>
          {/* First Name */}
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel}>FIRST NAME</label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              disabled={!isEditing}
              className={styles.inputField}
              placeholder="First Name"
            />
          </div>

          {/* Last Name */}
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel}>LAST NAME</label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              disabled={!isEditing}
              className={styles.inputField}
              placeholder="Last Name"
            />
          </div>

          {/* Email (Full Width) */}
          <div className={styles.inputGroupFull}>
            <label className={styles.inputLabel}>EMAIL</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              disabled={!isEditing} // Email usually disabled, but making it editable for now if in edit mode
              className={styles.inputField}
              placeholder="Email address"
            />
          </div>

          {/* Gender */}
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel}>GENDER</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              disabled={!isEditing}
              className={styles.selectField}
            >
              <option value="" disabled>Select Gender</option>
              {GENDERS.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>

          {/* Contact No */}
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel}>CONTACT NO.</label>
            <input
              type="tel"
              name="contactNo"
              value={formData.contactNo}
              onChange={handleChange}
              disabled={!isEditing}
              className={styles.inputField}
              placeholder="Contact Number"
            />
          </div>

          {/* Role */}
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel}>ROLE</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              disabled={!isEditing}
              className={styles.selectField}
            >
              <option value="" disabled>Select Role</option>
              {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>

          {/* Place */}
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel}>PLACE</label>
            <input
              type="text"
              name="place"
              value={formData.place}
              onChange={handleChange}
              disabled={!isEditing}
              className={styles.inputField}
              placeholder="Enter your location"
            />
          </div>
        </div>

        {/* Save Button below form if editing */}
        {isEditing && (
          <div className={styles.saveActionRow}>
            <button className={styles.saveBtn} onClick={handleSave}>
              Save Profile Changes
            </button>
            <button className={styles.cancelBtn} onClick={() => {
              setIsEditing(false);
              setSuccess("");
              setError("");
            }}>
              Cancel
            </button>
          </div>
        )}

        {/* Settings Links */}
        <div className={styles.settingsList}>
          <button className={styles.settingsRow} onClick={() => onNavigateTo("#/forgot-password")}>
            <span className={styles.settingsText}>Change Password</span>
            <Lock size={16} className={styles.settingsIcon} />
          </button>
          
          <button className={styles.settingsRow}>
            <span className={styles.settingsText}>Contact Support</span>
            <Headphones size={16} className={styles.settingsIcon} />
          </button>
        </div>

        {/* Delete Account */}
        <div className={styles.deleteAccountWrapper}>
          <button className={styles.deleteAccountBtn} onClick={handleDeleteAccount}>
            <Trash2 size={14} /> Delete Account
          </button>
        </div>

      </div>
    </div>
  );
}
