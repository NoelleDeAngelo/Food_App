import { getUserTags } from "@/lib/db/tags";
import styles from "./library.module.css";
import BottomNav from "@/components/BottomNav";
import { getUserCategories } from "@/lib/db/categories";
import { getAllUserItems } from "@/lib/db/items";
import FilterableFoodList from "@/components/FilterableFoodList";
import { requireUserId } from "@/lib/auth-session";

export default async function Library() {
  const userId = await requireUserId();

  const items = await getAllUserItems(userId);
  const categories = await getUserCategories(userId);
  const tags = await getUserTags(userId);

  return (
    <div className="app_page">
      <h1>Library</h1>
      <p className="subheading">A collection of all your foods.</p>
      <FilterableFoodList
        items={items}
        categories={categories}
        tags={tags}
        cardConfig={{
          showTags: false,
          primaryAction: "edit",
          actions: ["toggleGrocery", "toggleMenu"],
        }}
        hasSearch={true}
      />
      <BottomNav />
    </div>
  );
}
