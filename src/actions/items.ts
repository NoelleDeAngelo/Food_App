"use server";

import { FoodInput } from "@/types";
import { createItem, updateItem, deleteItem, updateItemIsAvailable, updateItemIsOnGroceryList } from "@/lib/db/items";
import { revalidatePath } from "next/cache";
import { getCurrentUserId } from "@/lib/auth-session";

const validateFoodInput = (item: FoodInput): FoodInput => {
  if (typeof item.name !== "string") {
    throw new Error("Invalid food name");
  }
  const nameTrimmed = item.name.trim();
  const validatedItem = { ...item };
  validatedItem.name = nameTrimmed;
  if (!nameTrimmed || nameTrimmed.length > 150) {
    throw new Error("Invalid food name");
  }
  if (typeof item.isAvailable !== "boolean") {
    throw new Error("Invalid isAvailable value");
  }
  if (typeof item.isOnGroceryList !== "boolean") {
    throw new Error("Invalid isOnGroceryList value");
  }
  if (
    !Array.isArray(item.categoryIds) ||
    !item.categoryIds.every((id) => Number.isSafeInteger(id) && id > 0)
  ) {
    throw new Error("Invalid categoryIds value");
  }
  if (
    !Array.isArray(item.tagIds) ||
    !item.tagIds.every((id) => Number.isSafeInteger(id) && id > 0)
  ) {
    throw new Error("Invalid tagIds value");
  }
  return validatedItem;
};

export async function updateFood(item: FoodInput, itemId: number) {
  item = validateFoodInput(item);
  if (!Number.isSafeInteger(itemId) || itemId <= 0) {
    throw new Error("Invalid item ID");
  }
  const userId = await getCurrentUserId();
  if (!userId) {
    throw new Error("User not authenticated");
  }

  const updatedItem = await updateItem(
    userId,
    itemId,
    item.name,
    item.isAvailable,
    item.isOnGroceryList,
    item.categoryIds,
    item.tagIds,
  );
  revalidatePath("/menu");
  revalidatePath("/library");
  revalidatePath("/grocery-list");
  return updatedItem;
}

export async function updateFoodIsAvailable(itemId: number, isAvailable: boolean) {
  if (!Number.isSafeInteger(itemId) || itemId <= 0) {
    throw new Error("Invalid item ID");
  }
  if (typeof isAvailable !== "boolean") {
    throw new Error("Invalid isAvailable value");
  }
  const userId = await getCurrentUserId();
  if (!userId) {
    throw new Error("User not authenticated");
  }

  const updatedItem = await updateItemIsAvailable(itemId, isAvailable, userId);
  revalidatePath("/menu");


  return updatedItem;
}

export async function updateFoodIsOnGroceryList(itemId: number, isOnGroceryList: boolean) {
  if (!Number.isSafeInteger(itemId) || itemId <= 0) {
    throw new Error("Invalid item ID");
  }
  if (typeof isOnGroceryList !== "boolean") {
    throw new Error("Invalid isOnGroceryList value");
  }
  const userId = await getCurrentUserId();
  if (!userId) {
    throw new Error("User not authenticated");
  }

  const updatedItem = await updateItemIsOnGroceryList(itemId, isOnGroceryList, userId);
  revalidatePath("/grocery-list");

  return updatedItem;
}

export async function createFood(item: FoodInput) {
  item = validateFoodInput(item);

  const userId = await getCurrentUserId();
  if (!userId) {
    throw new Error("User not authenticated");
  }

  const createdItem = await createItem(
    userId,
    item.name,
    item.isAvailable,
    item.isOnGroceryList,
    item.categoryIds,
    item.tagIds,
  );
  revalidatePath("/menu");
  revalidatePath("/library");
  revalidatePath("/grocery-list");
  return createdItem;
}

export async function deleteFood(itemId: number) {
  if (!Number.isSafeInteger(itemId) || itemId <= 0) {
    throw new Error("Invalid item ID");
  }
  const userId = await getCurrentUserId();
  if (!userId) {
    throw new Error("User not authenticated");
  }

  await deleteItem(userId, itemId);
  revalidatePath("/menu");
  revalidatePath("/library");
  revalidatePath("/grocery-list");
};
