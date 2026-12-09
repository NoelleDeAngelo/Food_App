import FoodForm from "@/components/FoodForm";
import styles from "./item.module.css";
import BottomNav from "@/components/BottomNav";
import { getUserTags } from "@/lib/db/tags";
import { getUserCategories } from "@/lib/db/categories";
import { requireUserId } from "@/lib/auth-session";
import BackButton from "@/components/BackButton";

export default async function Item() {
  const userId = await requireUserId();
  const categories = await getUserCategories(userId);

  const tags = await getUserTags(userId);

  return (
    <div className={styles.page}>
      <BackButton />
      <main className={styles.content}>
        <h1 className={styles.title}>Add Food</h1>
        <FoodForm
          createNewFood={true}
          allCategories={categories}
          allTags={tags}
        />
      </main>
      <BottomNav />
    </div>
  );
}
