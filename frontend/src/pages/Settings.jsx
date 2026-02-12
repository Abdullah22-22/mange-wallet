import React, { useState } from 'react';
import { FaPen } from 'react-icons/fa';
import './settings.css';
import logo from "../assets/profile.png";

const Setting = () => {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="setting-wrapper">
      <div className="settings-container">
        {/* Tabs */}
        <div className="tabs">
          <button
            className={`tab ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            Edit Profile
          </button>
          <button
            className={`tab ${activeTab === 'security' ? 'active' : ''}`}
            onClick={() => setActiveTab('security')}
          >
            Security
          </button>
        </div>

        {/* Profile Section */}
        {activeTab === 'profile' && (
          <div className="profile-section">
            <div className="avatar-wrapper">
              <img 
                src={logo}
                alt="Profile" 
                className="avatar" 
              />
              <button className="edit-btn">
                <FaPen />
              </button>
            </div>
            <form className="settings-form">
              <div className="form-row">
                <div className="input-group">
                  <label>Your Name</label>
                  <input type="text" defaultValue="Test" />
                </div>
                <div className="input-group">
                  <label>User Name</label>
                  <input type="text" defaultValue="Test" />
                </div>
              </div>

              <div className="form-row">
                <div className="input-group">
                  <label>Email</label>
                  <input type="email" defaultValue="Armin@gmail.com" />
                </div>
                <div className="input-group">
                  <label>Country</label>
                  <input type="text" defaultValue="Fi" />
                </div>
              </div>

              <div className="save-btn-container">
                <button type="button" className="save-btn">Save Profile</button>
              </div>
            </form>
          </div>
        )}

        {/* Security Section */}
        {activeTab === 'security' && (
          <div className="security-section">
            <form className="settings-form">
              <div className="form-row">
                <div className="input-group">
                  <label>Current Password</label>
                  <input type="password" placeholder="Current Password" />
                </div>
              </div>
              <div className="form-row">
                <div className="input-group">
                  <label>New Password</label>
                  <input type="password" placeholder="New Password" />
                </div>
                <div className="input-group">
                  <label>Confirm Password</label>
                  <input type="password" placeholder="Confirm Password" />
                </div>
              </div>
              <div className="save-btn-container">
                <button type="button" className="save-btn">Save Password</button>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};

export default Setting;
