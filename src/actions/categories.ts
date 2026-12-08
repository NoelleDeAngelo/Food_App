"use server";

import {
  deleteCategory,
  createCategory,
  updateCategory,
} from "@/lib/db/categories";
import { revalidatePath } from "next/cache";
import { getCurrentUserId } from "@/lib/auth-session";

export async function deleteUserCategory(categoryId: number) {
  if (!Number.isSafeInteger(categoryId) || categoryId <= 0) {
    throw new Error("Invalid category ID");
  }
  const userId = await getCurrentUserId();
  if (!userId) {
    throw new Error("User not authenticated");
  }

  await deleteCategory(userId, categoryId);
  revalidatePath("/settings/categories");
}

export async function createUserCategory(name: string) {
  if (typeof name !== "string" || !name.trim()) {
    throw new Error("Invalid category name");
  }
  const userId = await getCurrentUserId();
  if (!userId) {
    throw new Error("User not authenticated");
  }

  await createCategory(userId, name.trim());
  revalidatePath("/settings/categories");
}

export async function updateUserCategory(categoryId: number, name: string) {
  if (!Number.isSafeInteger(categoryId) || categoryId <= 0) {
    throw new Error("Invalid category ID");
  }
  if (typeof name !== "string" || !name.trim()) {
    throw new Error("Invalid category name");
  }
  const userId = await getCurrentUserId();
  if (!userId) {
    throw new Error("User not authenticated");
  }

  await updateCategory(userId, categoryId, name.trim());
  revalidatePath("/settings/categories");
}
