import BottomNav from "@/components/BottomNav";
import styles from "./grocery-list.module.css";
import FilterableFoodList from "@/components/FilterableFoodList";
import { getUserTags } from "@/lib/db/tags";
import { getUserCategories } from "@/lib/db/categories";
import { getGroceryListUserItems } from "@/lib/db/items";
import { requireUserId } from "@/lib/auth-session";

export default async function GroceryListPage() {
  const userId = await requireUserId();
  const items = await getGroceryListUserItems(userId);
  const categories = await getUserCategories(userId);
  const tags = await getUserTags(userId);

  return (
    <div className="app_page">
      <h1>Grocery List</h1>
      <p className="subheading">List of foods or meals to buy.</p>
      <FilterableFoodList
        categories={categories}
        items={items}
        tags={tags}
        cardConfig={{
          showTags: false,
          primaryAction: "checkOff",
          actions: ["toggleGrocery"],
        }}
        hasSearch={false}
      />
      <BottomNav />
    </div>
  );
}
