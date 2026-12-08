import OptionCard from "@/components/OptionCard";
import { requireUserId } from "@/lib/auth-session";
import styles from "./categories.module.css";
import { getUserCategories } from "@/lib/db/categories";
import AddOptionButton from "@/components/AddOptionButton";
import {
  createUserCategory,
  updateUserCategory,
  deleteUserCategory,
} from "@/actions/categories";
import BackButton from "@/components/BackButton";

export default async function Categories() {
  const userId = await requireUserId();

  const categories = await getUserCategories(userId);

  return (
    <div className="app_page">
      <BackButton />
      <h1>Manage Categories</h1>
      <p className="subheading">
        Add, edit, and delete categories to organize your foods.
      </p>
      <AddOptionButton
        optionName="Category"
        createAction={createUserCategory}
      />
      <div className={styles.CategoriesContainer}>
        {categories.map((category) => (
          <OptionCard
            key={category.id}
            name={category.name}
            id={category.id}
            optionName="Category"
            updateAction={updateUserCategory}
            deleteAction={deleteUserCategory}
          />
        ))}
      </div>
    </div>
  );
}
