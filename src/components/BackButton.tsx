"use client";
import styles from "./BackButton.module.css";
import { IoChevronBackOutline } from "react-icons/io5";
import { useRouter } from "next/navigation";

export default function BackButton({}) {
  const router = useRouter();

  return (
    <button onClick={() => router.back()} className={styles.backButton}>
      <IoChevronBackOutline />
      <span>Back</span>
    </button>
  );
}
