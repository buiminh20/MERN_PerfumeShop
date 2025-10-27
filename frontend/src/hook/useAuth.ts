// hooks/useAuth.ts
import { useState, useEffect } from "react";
import { getCurrentUser } from "../services/userAPI/auth/API";

export const useAuth = () => {
  const [user, setUser] = useState(() => getCurrentUser());

  useEffect(() => {
    // Listen for storage changes from other tabs
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "user" || e.key === "token") {
        // Reload user data when localStorage changes
        const updatedUser = getCurrentUser();
        setUser(updatedUser);

        // If user is null (logged out), reload the page to clear state
        if (!updatedUser) {
          window.location.reload();
        }
      }
    };

    // Listen for custom event in the same tab
    const handleAuthChange = () => {
      setUser(getCurrentUser());
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("auth-change", handleAuthChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("auth-change", handleAuthChange);
    };
  }, []);

  return user;
};
