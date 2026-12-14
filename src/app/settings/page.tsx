import styles from "./settings.module.css";
import BottomNav from "@/components/BottomNav";
import { requireUserId } from "@/lib/auth-session";
import SignOutButton from "@/components/SignOutButton";
import Link from "next/link";
import BackButton from "@/components/BackButton";
import { IoChevronForwardOutline } from "react-icons/io5";

export default async function Profile() {
  const userId = await requireUserId();

  return (
    <div className="app_page">
      <BackButton />
      <h1>Settings</h1>

      <div className={styles.settingsLinks}>
        <Link href="/settings/tags" className={styles.link}>
          Manage Tags
          <IoChevronForwardOutline aria-hidden="true" />
        </Link>
      </div>
      <div className={styles.settingsLinks}>
        <Link href="/settings/categories" className={styles.link}>
          Manage Categories
          <IoChevronForwardOutline aria-hidden="true" />
        </Link>
      </div>

      <div className={styles.accountActions}>
        <SignOutButton />
      </div>

      <BottomNav />
    </div>
  );
}
