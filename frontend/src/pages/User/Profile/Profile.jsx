import { useState, useEffect } from "react";
import { FaPen } from "react-icons/fa";
import { useAuthContext } from "@/context/AuthContext";
import logo from "@/assets/profile.png";
import "./Profile.css";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const { user, updateProfile, updatePassword, logout, deleteAccount } = useAuthContext();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("profile");
  const BASE_URL = "http://localhost:4001";

  const [profile, setProfile] = useState({
    name: "",
    username: "",
    email: "",
    country: "",
    avatarFile: null,
    avatarPreview: logo,
  });

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
  if (!user) return;
  setProfile({
    name: user.name || "",
    username: user.username || "",
    email: user.email || "",
    country: user.country || "",
    // If user has an avatar, use it; otherwise, use the default logo
    avatarPreview: user.avatar ? `${BASE_URL}/uploads/${user.avatar}` : logo,
    avatarFile: null,
  });
}, [user]);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfile((prev) => ({
        ...prev,
        avatarFile: file,
        avatarPreview: URL.createObjectURL(file),
      }));
    }
  };

  const handleSaveProfile = async () => {
    setError("");
    setMessage("");

    const formData = new FormData();
    formData.append("name", profile.name);
    formData.append("username", profile.username);
    formData.append("email", profile.email);
    formData.append("country", profile.country);
    if (profile.avatarFile) formData.append("avatar", profile.avatarFile);

    try {
      const data = await updateProfile(formData);
      setMessage("Profile updated successfully!");
      setProfile((prev) => ({
        ...prev,
        avatarFile: null,
        avatarPreview: data.user.avatar ? `${BASE_URL}/uploads/${data.user.avatar}` : logo,
      }));
    } catch (e) {
      setError(e.message || "Failed to update profile");
    }
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswords((prev) => ({ ...prev, [name]: value }));
  };

  const handleSavePassword = async () => {
    setError("");
    setMessage("");

    const { currentPassword, newPassword, confirmPassword } = passwords;

    if (!currentPassword || !newPassword || !confirmPassword) {
      setError("Please fill all password fields");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("New passwords do not match");
      return;
    }

    try {
      await updatePassword({ currentPassword, newPassword });
      setMessage("Password updated successfully!");
      setPasswords({ currentPassword: "", newPassword: "", confirmPassword: "" });

      // after password change, log the user out for security
      logout();
      navigate("/");
    } catch (e) {
      setError(e.message || "Failed to update password");
    }
    
  };
const handleDeleteAccount = async () => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete your account? This action cannot be undone."
  );

  if (!confirmDelete) return;

  try {
    await deleteAccount();
    navigate("/");
  } catch (e) {
    setError(e.message || "Failed to delete account");
  }
};
  return (
    <div className="setting-wrapper">
      <div className="settings-container">
        <div className="tabs">
          <button
            className={`tab ${activeTab === "profile" ? "active" : ""}`}
            onClick={() => setActiveTab("profile")}
          >
            Edit Profile
          </button>
          <button
            className={`tab ${activeTab === "security" ? "active" : ""}`}
            onClick={() => setActiveTab("security")}
          >
            Security
          </button>
        </div>

        {activeTab === "profile" && (
          <div className="profile-section">
            <div className="avatar-wrapper">
              <img src={profile.avatarPreview} alt="Profile" className="avatar" />
              <label className="edit-btn">
                <FaPen />
                <input
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={handleAvatarChange}
                />
              </label>
            </div>

            {message && <div className="success-message">{message}</div>}
            {error && <div className="error-message">{error}</div>}

            <form className="settings-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-row">
                <div className="input-group">
                  <label>Your Name</label>
                  <input
                    name="name"
                    type="text"
                    value={profile.name}
                    onChange={handleProfileChange}
                  />
                </div>
                {/* <div className="input-group">
                  <label>User Name</label>
                  <input
                    name="username"
                    type="text"
                    value={profile.username}
                    onChange={handleProfileChange}
                  />
                </div> */}
              </div>

              <div className="form-row">
                <div className="input-group">
                  <label>Email</label>
                  <input
                    name="email"
                    type="email"
                    value={profile.email}
                    onChange={handleProfileChange}
                  />
                </div>
                {/* <div className="input-group">
                  <label>Country</label>
                  <input
                    name="country"
                    type="text"
                    value={profile.country}
                    onChange={handleProfileChange}
                  />
                </div> */}
              </div>

              <div className="save-btn-container">
                <button
                  type="button"
                  className="save-btn"
                  onClick={handleSaveProfile}
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        )}

        {activeTab === "security" && (
          <div className="security-section">
            {message && <div className="success-message">{message}</div>}
            {error && <div className="error-message">{error}</div>}

            <form className="settings-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-row">
                <div className="input-group">
                  <label>Current Password</label>
                  <input
                    name="currentPassword"
                    type="password"
                    placeholder="Current Password"
                    value={passwords.currentPassword}
                    onChange={handlePasswordChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="input-group">
                  <label>New Password</label>
                  <input
                    name="newPassword"
                    type="password"
                    placeholder="New Password"
                    value={passwords.newPassword}
                    onChange={handlePasswordChange}
                  />
                </div>
                <div className="input-group">
                  <label>Confirm Password</label>
                  <input
                    name="confirmPassword"
                    type="password"
                    placeholder="Confirm Password"
                    value={passwords.confirmPassword}
                    onChange={handlePasswordChange}
                  />
                </div>
              </div>

              <div className="save-btn-container">
                <button
                  type="button"
                  className="save-btn"
                  onClick={handleSavePassword}>
                  Save Password
                </button>
                <button
    type="button"
    className="delete-btn"
    onClick={handleDeleteAccount}
  >
    Delete Account
  </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;