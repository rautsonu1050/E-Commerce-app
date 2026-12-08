import { useState } from "react";
import "./ProfileModal.css";

const ProfileModal = ({ isOpen, onClose, profile, onSaveProfile }) => {
  const [formData, setFormData] = useState(profile);
  const [savedMessage, setSavedMessage] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveProfile(formData);
    setSavedMessage(true);
  };

  return (
    <div className="profile-overlay" onClick={onClose}>
      <div className="profile-modal" onClick={(e) => e.stopPropagation()}>
        <button className="profile-close" onClick={onClose}>
          ✕
        </button>

        <h2>My Profile</h2>

        <form onSubmit={handleSubmit} className="profile-form">
          <label>
            Full Name
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />
          </label>

          <label>
            Email
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </label>

          <label>
            Phone
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
            />
          </label>

          <label>
            Default Shipping Address
            <textarea
              name="address"
              rows="2"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter shipping address"
            />
          </label>

          {savedMessage && (
            <p className="profile-saved">Profile saved successfully!</p>
          )}

          <button type="submit" className="profile-save-btn">
            Save Profile
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfileModal;