import { getUsersItemById } from "@/lib/db/items";
import { getUserCategories } from "@/lib/db/categories";
import { getUserTags } from "@/lib/db/tags";
import styles from "../item.module.css";
import BottomNav from "@/components/BottomNav";
import { notFound } from "next/navigation";
import FoodForm from "@/components/FoodForm";
import { requireUserId } from "@/lib/auth-session";
import BackButton from "@/components/BackButton";

export default async function Item({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const userId = await requireUserId();
  const { id } = await params;
  const itemId = Number(id);

  const item = await getUsersItemById(itemId, userId);
  if (!item) {
    notFound();
  }

  const categories = await getUserCategories(userId);

  const tags = await getUserTags(userId);

  return (
    <div className={styles.page}>
      <BackButton />
      <main className={styles.content}>
        <h1 className={styles.title}>Edit Food</h1>
        <FoodForm
          createNewFood={false}
          item={item}
          allCategories={categories}
          allTags={tags}
        />
      </main>
      <BottomNav />
    </div>
  );
}
