"use client";

import styles from "./OptionCard.module.css";
import { LuPencil, LuTrash2 } from "react-icons/lu";
import { useRef, useState } from "react";

export default function OptionCard({
  name,
  id,
  optionName,
  updateAction,
  deleteAction,
}: {
  name: string;
  id: number;
  optionName: string;
  updateAction: (id: number, name: string) => Promise<void>;
  deleteAction: (id: number) => Promise<void>;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isPending, setIsPending] = useState(false);
  const [optionValue, setOptionValue] = useState(name);

  const handleDelete = async () => {
    await deleteAction(id);
  };

  const handleOpenDialog = () => {
    dialogRef.current?.showModal();
  };

  const handleCloseDialog = () => {
    dialogRef.current?.close();
    setOptionValue("");
  };
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsPending(true);
    const formData = new FormData(e.currentTarget);
    const optionValue = formData.get("name")?.toString().trim();
    if (!optionValue) {
      alert(`Please enter a ${optionName.toLowerCase()} name.`);
      setIsPending(false);
      return;
    }
    try {
      await updateAction(id, optionValue);
      setIsPending(false);
      handleCloseDialog();
      setOptionValue(optionValue);
    } catch (error) {
      console.error(`Error updating ${optionName.toLowerCase()}:`, error);
      alert(
        `An error occurred while updating the ${optionName.toLowerCase()}.`,
      );
      setIsPending(false);
    }
  };

  return (
    <div className={styles.OptionCard}>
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
            type="text"
            name="name"
            required
            aria-label={`${optionName} name`}
            value={optionValue}
            onChange={(e) => setOptionValue(e.target.value)}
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
              Save {optionName}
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
