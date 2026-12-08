"use client";

import { deleteUserTag, updateUserTag } from "@/actions/tags";
import styles from "./TagCard.module.css";
import { LuPencil, LuTrash2 } from "react-icons/lu";
import { useRef, useState } from "react";

export default function TagCard({ name, id }: { name: string; id: number }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isPending, setIsPending] = useState(false);
  const [tagName, setTagName] = useState(name);

  const handleDelete = async () => {
    await deleteUserTag(id);
  };

  const handleOpenDialog = () => {
    dialogRef.current?.showModal();
  };

  const handleCloseDialog = () => {
    dialogRef.current?.close();
    setTagName("");
  };
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsPending(true);
    const formData = new FormData(e.currentTarget);
    const tagName = formData.get("tagName")?.toString().trim();
    if (!tagName) {
      alert("Please enter a tag name.");
      return;
    }
    try {
      await updateUserTag(id, tagName);
      setIsPending(false);
      handleCloseDialog();
      setTagName(tagName);
    } catch (error) {
      console.error("Error updating tag:", error);
      alert("An error occurred while updating the tag.");
      setIsPending(false);
    }
  };

  return (
    <div className={styles.TagCard}>
      <h2 className={styles.name}>{name}</h2>
      <button
        className={styles.editButton}
        onClick={handleOpenDialog}
        aria-label={`Edit ${name}`}
      >
        <LuPencil size={20} />
      </button>
      <dialog ref={dialogRef} className={styles.dialog}>
        <form onSubmit={handleSubmit}>
          <input
            id="tagName"
            type="text"
            name="tagName"
            required
            aria-label="Tag name"
            value={tagName}
            onChange={(e) => setTagName(e.target.value)}
          />

          <div className={styles.buttonRow}>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={handleCloseDialog}
            >
              Cancel
            </button>

            <button
              type="submit"
              className={styles.submitButton}
              disabled={isPending}
            >
              Save Tag
            </button>
          </div>
        </form>
      </dialog>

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
