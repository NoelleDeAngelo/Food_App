"use server";

import { deleteTag, createTag, updateTag } from "@/lib/db/tags";
import { revalidatePath } from "next/cache";
import { getCurrentUserId } from "@/lib/auth-session";

export async function deleteUserTag(tagId: number) {
  if (!Number.isSafeInteger(tagId) || tagId <= 0) {
    throw new Error("Invalid tag ID");
  }
  const userId = await getCurrentUserId();
  if (!userId) {
    throw new Error("User not authenticated");
  }

  await deleteTag(userId, tagId);
  revalidatePath("/settings/tags");
}

export async function createUserTag(name: string) {
  if (typeof name !== "string" || !name.trim()) {
    throw new Error("Invalid tag name");
  }
  const userId = await getCurrentUserId();
  if (!userId) {
    throw new Error("User not authenticated");
  }

  await createTag(userId, name.trim());
  revalidatePath("/settings/tags");
}

export async function updateUserTag(tagId: number, name: string) {
  if (!Number.isSafeInteger(tagId) || tagId <= 0) {
    throw new Error("Invalid tag ID");
  }
  if (typeof name !== "string" || !name.trim()) {
    throw new Error("Invalid tag name");
  }
  const userId = await getCurrentUserId();
  if (!userId) {
    throw new Error("User not authenticated");
  }

  await updateTag(userId, tagId, name.trim());
  revalidatePath("/settings/tags");
}
