"use client";

import { deleteUserTag, updateUserTag } from "@/actions/tags";
import styles from "./TagCard.module.css";
import { LuPencil, LuTrash2 } from "react-icons/lu";

export default function TagCard({ name, id }: { name: string; id: number }) {
  const handleEdit = () => {};

  const handleDelete = async () => {
    await deleteUserTag(id);
  };

  return (
    <div className={styles.TagCard}>
      <h2 className={styles.name}>{name}</h2>
      <button
        className={styles.editButton}
        onClick={handleEdit}
        aria-label={`Edit ${name}`}
      >
        <LuPencil size={20} />
      </button>

      <button
        className={styles.deleteButton}
        onClick={handleDelete}
        aria-label={`Delete ${name}`}
      >
        <LuTrash2 size={20} />
      </button>
    </div>
  );
}
