import prisma from "@/lib/db/prisma";

export async function getUserTags(userId: string) {
  const tags = await prisma.tag.findMany({
    where: {
      userId: userId,
    },
  });
  return tags;
}

export async function createTag(userId: string, name: string) {
  const newTag = await prisma.tag.upsert({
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
  return newTag;
}

export async function updateTag(userId: string, tagId: number, name: string) {
  const updatedTag = await prisma.tag.update({
    where: {
      userId: userId,
      id: tagId,
    },
    data: {
      name: name,
    },
  });
  return updatedTag;
}

export async function deleteTag(userId: string, tagId: number) {
  const deletedTag = await prisma.tag.delete({
    where: {
      userId: userId,
      id: tagId,
    },
  });
  return deletedTag;
}
