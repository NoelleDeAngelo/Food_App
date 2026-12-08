import OptionCard from "@/components/OptionCard";
import { requireUserId } from "@/lib/auth-session";
import styles from "./tags.module.css";
import { getUserTags } from "@/lib/db/tags";
import AddOptionButton from "@/components/AddOptionButton";
import { createUserTag, updateUserTag, deleteUserTag } from "@/actions/tags";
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
      <AddOptionButton optionName="Tag" createAction={createUserTag} />
      <div className={styles.TagsContainer}>
        {tags.map((tag) => (
          <OptionCard
            key={tag.id}
            name={tag.name}
            id={tag.id}
            optionName="Tag"
            updateAction={updateUserTag}
            deleteAction={deleteUserTag}
          />
        ))}
      </div>
    </div>
  );
}
