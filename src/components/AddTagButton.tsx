"use client";

import { useRef, useState } from "react";
import styles from "./AddTagButton.module.css";
import { createUserTag } from "@/actions/tags";

export default function AddTagButton() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isPending, setIsPending] = useState(false);
  const [tagName, setTagName] = useState("");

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
      await createUserTag(tagName);
      setIsPending(false);
      handleCloseDialog();
      setTagName("");
    } catch (error) {
      console.error("Error creating tag:", error);
      alert("An error occurred while creating the tag.");
      setIsPending(false);
    }
  };

  return (
    <>
      <button className={styles.addButton} onClick={handleOpenDialog}>
        Add Tag
      </button>
      <dialog ref={dialogRef} className={styles.dialog}>
        <form onSubmit={handleSubmit}>
          <label htmlFor="tagName">Tag</label>
          <input
            type="text"
            name="tagName"
            required
            value={tagName}
            onChange={(e) => setTagName(e.target.value)}
          />
          <button type="submit" disabled={isPending}>
            Add Tag
          </button>
          <button type="button" onClick={handleCloseDialog}>
            Cancel
          </button>
        </form>
      </dialog>
    </>
  );
}
