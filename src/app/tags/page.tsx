import TagCard from "@/components/TagCard";
import { requireUserId } from "@/lib/auth-session";
import styles from "./tags.module.css";
import { getUserTags } from "@/lib/db/tags";
import AddTagButton from "@/components/AddTagButton";
import BackButton from "@/components/BackButton";

export default async function Tags() {
  const userId = await requireUserId();

  const tags = await getUserTags(userId);

  return (
    <div className="app_page">
      <BackButton />
      <h1>Manage Tags</h1>
      <p className="subheading">
        Add, edit, and delete tags to describe your foods and make them easier
        to find.
      </p>
      <AddTagButton />
      <div className={styles.TagsContainer}>
        {tags.map((tag) => (
          <TagCard key={tag.id} name={tag.name} id={tag.id} />
        ))}
      </div>
    </div>
  );
}
