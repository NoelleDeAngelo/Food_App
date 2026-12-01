import styles from "./profile.module.css";
import BottomNav from "@/components/BottomNav";
import { requireUserId } from "@/lib/auth-session";
import SignOutButton from "@/components/SignOutButton";
import Link from "next/link";

export default function Profile() {
  const userId = requireUserId();

  return (
    <div className="app_page">
      <h1>Settings</h1>
      <Link href="tags" className={styles.link}>
        Manage Tags
      </Link>
      <SignOutButton />
      <BottomNav />
    </div>
  );
}
