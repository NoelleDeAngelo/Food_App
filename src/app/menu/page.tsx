import styles from "./menu.module.css";
import BottomNav from "@/components/BottomNav";
import { requireUserId } from "@/lib/auth-session";
import { getAvailableUserItems } from "@/lib/db/items";
import { getUserCategories } from "@/lib/db/categories";
import { getUserTags } from "@/lib/db/tags";
import FilterableFoodList from "@/components/FilterableFoodList";

export default async function Menu() {
  const userId = await requireUserId();

  const items = await getAvailableUserItems(userId);
  const categories = await getUserCategories(userId);
  const tags = await getUserTags(userId);

  return (
    <div className="app_page">
      <h1>Menu</h1>
      <p className="subheading">What are you in the mood for?</p>
      <FilterableFoodList
        categories={categories}
        items={items}
        tags={tags}
        cardConfig={{
          showTags: true,
          primaryAction: "edit",
          actions: [],
        }}
        hasSearch={false}
      />
      <BottomNav />
    </div>
  );
}
