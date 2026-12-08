"use client";

import { useRef, useState } from "react";
import styles from "./AddOptionButton.module.css";

export default function AddOptionButton({
  optionName,
  createAction,
}: {
  optionName: string;
  createAction: (name: string) => Promise<void>;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isPending, setIsPending] = useState(false);
  const [optionValue, setOptionValue] = useState("");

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
      await createAction(optionValue);
      setIsPending(false);
      handleCloseDialog();
      setOptionValue("");
    } catch (error) {
      console.error(`Error creating ${optionName.toLowerCase()}:`, error);
      alert(
        `An error occurred while creating the ${optionName.toLowerCase()}.`,
      );
      setIsPending(false);
    }
  };

  return (
    <>
      <button className={styles.addButton} onClick={handleOpenDialog}>
        Add {optionName}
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
              Add {optionName}
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
