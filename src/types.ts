import type { Item, Tag, Category } from "~/generated/prisma/client";

export type TagSummary = Pick<Tag, "id" | "name">;

export type CategorySummary = Pick<Category, "id" | "name">;

export type ItemWithTagsAndCategories = Pick<
  Item,
  "id" | "name" | "isAvailable" | "isOnGroceryList"
> & {
  tags: TagSummary[];
  categories: CategorySummary[];
};

export type FoodInput = Pick<
  Item,
  "name" | "isAvailable" | "isOnGroceryList"
> & {
  categoryIds: number[];
  tagIds: number[];
};

export type FoodCardConfig = {
  showTags: boolean;
  primaryAction: "edit" | "checkOff";
  actions: ("toggleGrocery" | "toggleMenu" )[];
};