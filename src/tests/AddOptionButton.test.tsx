import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import AddOptionButton from "@/components/AddOptionButton";

describe("AddOptionButton", () => {
  it("creates a tag with the trimmed name and closes the dialog", async () => {
    const user = userEvent.setup();
    const createTag = vi.fn();

    render(<AddOptionButton optionName="Tag" createAction={createTag} />);

    await user.click(screen.getByRole("button", { name: "Add Tag" }));
    const dialog = screen.getByRole("dialog");
    await user.type(screen.getByRole("textbox", { name: "Tag name" }), "  Warm  ");
    await user.click(within(dialog).getByRole("button", { name: "Add Tag" }));

    expect(createTag).toHaveBeenCalledWith("Warm");
    expect(dialog).not.toBeVisible();
  });

  it("clears the name when adding a category is canceled", async () => {
    const user = userEvent.setup();
    const createCategory = vi.fn();

    render(
      <AddOptionButton optionName="Category" createAction={createCategory} />,
    );

    const addButton = screen.getByRole("button", { name: "Add Category" });
    await user.click(addButton);
    await user.type(
      screen.getByRole("textbox", { name: "Category name" }),
      "Breakfast",
    );
    await user.click(screen.getByRole("button", { name: "Cancel" }));

    expect(createCategory).not.toHaveBeenCalled();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.click(addButton);
    expect(screen.getByRole("textbox")).toHaveValue("");
  });
});
