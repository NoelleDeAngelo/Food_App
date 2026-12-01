"use client";
import styles from "./SignOutButton.module.css";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignOutButton() {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  const handleSignOut = async () => {
    setIsPending(true);
    try {
      const { error } = await authClient.signOut();
      if (error) {
        alert(error.message || "Unable to sign out");
        setIsPending(false);
      } else {
        router.replace("/login");
      }
    } catch (error) {
      console.error("Error signing out:", error);
      alert("An error occurred while signing out.");
      setIsPending(false);
    }
  };

  return (
    <button
      className={styles.button}
      onClick={handleSignOut}
      disabled={isPending}
    >
      Sign Out
    </button>
  );
}
