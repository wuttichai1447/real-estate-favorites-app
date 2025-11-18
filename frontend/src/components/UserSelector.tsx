"use client";

import { useState } from "react";
import styles from "./UserSelector.module.css";

const SAMPLE_USERS = ["alice", "bob", "charlie", "diana"];

interface UserSelectorProps {
  selectedUserId: string;
  onUserChange: (userId: string) => void;
}

export default function UserSelector({ selectedUserId, onUserChange }: UserSelectorProps) {
  const [customUserId, setCustomUserId] = useState("");
  const [isCustomMode, setIsCustomMode] = useState(false);

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (e.target.value === "custom") {
      setIsCustomMode(true);
      if (customUserId) {
        onUserChange(customUserId);
      }
    } else {
      setIsCustomMode(false);
      onUserChange(e.target.value);
    }
  };

  const handleCustomInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.trim();
    setCustomUserId(value);
    if (value) {
      onUserChange(value);
    }
  };

  return (
    <div className={styles.container}>
      <label htmlFor="user-select" className={styles.label}>
        Select User:
      </label>
      <div className={styles.inputGroup}>
        <select
          id="user-select"
          value={isCustomMode ? "custom" : selectedUserId || ""}
          onChange={handleSelectChange}
          className={styles.select}
        >
          <option value="">-- Choose a user --</option>
          {SAMPLE_USERS.map((user) => (
            <option key={user} value={user}>
              {user}
            </option>
          ))}
          <option value="custom">Custom (Enter ID)</option>
        </select>
        {isCustomMode && (
          <input
            type="text"
            placeholder="Enter user ID"
            value={customUserId}
            onChange={handleCustomInputChange}
            className={styles.input}
          />
        )}
      </div>
      {selectedUserId && (
        <p className={styles.currentUser}>Current user: <strong>{selectedUserId}</strong></p>
      )}
    </div>
  );
}

