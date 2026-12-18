"use client";
import { ItemWithTagsAndCategories, FoodCardConfig } from "@/types";
import TagPill from "./TagPill";
import styles from "./FoodCard.module.css";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { IoRestaurantOutline, IoCartOutline } from "react-icons/io5";
import { updateFoodIsAvailable, updateFoodIsOnGroceryList } from "@/actions/items";


type FoodCardProps = {
  item: ItemWithTagsAndCategories;
  cardConfig: FoodCardConfig;
};

export default function FoodCard({
  item,
  cardConfig
}: FoodCardProps) {

  const [isChecked, setIsChecked] = useState(false);


const router = useRouter();

const handlePrimaryAction = () => {
  if (cardConfig.primaryAction === "edit") {
    router.push(`/item/${item.id}`);
  } else if (cardConfig.primaryAction === "checkOff") {
    setIsChecked((prev) => !prev);
  }
}

const handleToggleMenu = async () => {
  await updateFoodIsAvailable(item.id, !item.isAvailable);


};

const handleToggleGrocery = async () => {
  await updateFoodIsOnGroceryList(item.id, !item.isOnGroceryList);

};


  return (
    <div className={styles.foodCard}>
      <div onClick={handlePrimaryAction} className={styles.info}>
        <h2 className={`${styles.name} ${isChecked ? styles.checked : ""}`}>
          {item.name}
        </h2>
        <div className={styles.tags}>
          {cardConfig.showTags &&
            item.tags.map((tag) => <TagPill key={tag.id} tag={tag} />)}
        </div>
      </div>
      <div className={styles.actions}>
        {cardConfig.actions.includes("toggleMenu") && (
          <button
            onClick={handleToggleMenu}
            className={`${styles.actionButton} ${item.isAvailable ? styles.red : styles.green}`}
            aria-label={item.isAvailable ? "Remove from menu" : "Add to menu"}
          >
            {item.isAvailable ? "−" : "+"}
            <IoRestaurantOutline />
          </button>
        )}
        {cardConfig.actions.includes("toggleGrocery") && (
          <button
            onClick={handleToggleGrocery}
            className={`${styles.actionButton} ${item.isOnGroceryList ? styles.red : styles.green}`}
            aria-label={item.isOnGroceryList ? "Remove from grocery list" : "Add to grocery list"}
          >
            {item.isOnGroceryList ? "−" : "+"}
            <IoCartOutline />
          </button>
        )}
      </div>
    </div>
  );
}
