
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getProfiles,
  saveProfiles,
  setActiveProfile,
} from "../utils/profileStorage";

const avatars = ["😀", "😎", "🧒", "👩", "👨", "🐱", "🦸", "🐼"];

function ProfileSelector() {
  const [profiles, setProfiles] = useState(getProfiles);
  const [manageMode, setManageMode] = useState(false);
  const [newName, setNewName] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState("😀");

  const navigate = useNavigate();

  const chooseProfile = (profile) => {
    if (manageMode) return;

    setActiveProfile(profile.id);
    navigate("/browse");
  };

  const addProfile = (event) => {
    event.preventDefault();

    const name = newName.trim();

    if (!name) {
      alert("Please enter a profile name.");
      return;
    }

    if (profiles.length >= 5) {
      alert("You can create a maximum of 5 profiles.");
      return;
    }

    const newProfile = {
      id: `profile-${Date.now()}`,
      name,
      avatar: selectedAvatar,
    };

    const updatedProfiles = [...profiles, newProfile];

    setProfiles(updatedProfiles);
    saveProfiles(updatedProfiles);
    setNewName("");
    setSelectedAvatar("😀");
  };

  const deleteProfile = (profileId) => {
    if (profiles.length <= 1) {
      alert("At least one profile must remain.");
      return;
    }

    const confirmed = window.confirm(
      "Delete this profile and its saved data?"
    );

    if (!confirmed) return;

    const updatedProfiles = profiles.filter(
      (profile) => profile.id !== profileId
    );

    saveProfiles(updatedProfiles);
    setProfiles(updatedProfiles);
  };

  return (
    <div className="profile-selector">
      <header className="profile-header">
        <h1 className="profile-logo">NETFLIX</h1>
      </header>

      <main className="profile-content">
        <h2>Who's Watching?</h2>

        <div className="profile-grid">
          {profiles.map((profile) => (
            <div className="profile-item" key={profile.id}>
              <button
                className="profile-avatar-button"
                onClick={() => chooseProfile(profile)}
                aria-label={`Select ${profile.name} profile`}
              >
                <span className="profile-avatar">
                  {profile.avatar}
                </span>

                {manageMode && (
                  <span className="profile-delete-mark">
                    ×
                  </span>
                )}
              </button>

              <span className="profile-name">
                {profile.name}
              </span>

              {manageMode && (
                <button
                  className="delete-profile-button"
                  onClick={() => deleteProfile(profile.id)}
                >
                  Delete
                </button>
              )}
            </div>
          ))}

          {profiles.length < 5 && (
            <button
              className="add-profile"
              onClick={() => setManageMode(true)}
            >
              <span>+</span>
              <small>Add Profile</small>
            </button>
          )}
        </div>

        <button
          className="manage-profiles-button"
          onClick={() => setManageMode(!manageMode)}
        >
          {manageMode ? "Done" : "Manage Profiles"}
        </button>

        {manageMode && profiles.length < 5 && (
          <form
            className="add-profile-form"
            onSubmit={addProfile}
          >
            <h3>Create a Profile</h3>

            <input
              type="text"
              placeholder="Enter profile name"
              value={newName}
              maxLength={20}
              onChange={(event) =>
                setNewName(event.target.value)
              }
            />

            <p>Choose an avatar</p>

            <div className="avatar-options">
              {avatars.map((avatar) => (
                <button
                  type="button"
                  key={avatar}
                  className={
                    selectedAvatar === avatar ? "selected" : ""
                  }
                  onClick={() => setSelectedAvatar(avatar)}
                >
                  {avatar}
                </button>
              ))}
            </div>

            <button className="create-profile-button" type="submit">
              Create Profile
            </button>
          </form>
        )}
      </main>
    </div>
  );
}

export default ProfileSelector;
