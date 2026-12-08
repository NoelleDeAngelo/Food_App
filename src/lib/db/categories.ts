import prisma from "@/lib/db/prisma";

export async function getUserCategories(userId: string) {
  const categories = await prisma.category.findMany({
    where: {
      userId: userId,
    },
  });
  return categories;
}

export async function createCategory(userId: string, name: string) {
  const newCategory = await prisma.category.upsert({
    where: {
      userId_name: {
        userId,
        name,
      },
    },
    update: {},
    create: {
      userId,
      name,
    },
  });
  return newCategory;
}

export async function updateCategory(
  userId: string,
  categoryId: number,
  name: string,
) {
  const updatedCategory = await prisma.category.update({
    where: {
      userId: userId,
      id: categoryId,
    },
    data: {
      name: name,
    },
  });
  return updatedCategory;
}

export async function deleteCategory(userId: string, categoryId: number) {
  const deletedCategory = await prisma.category.delete({
    where: {
      userId: userId,
      id: categoryId,
    },
  });
  return deletedCategory;
}
