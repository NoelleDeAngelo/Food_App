import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import OptionCard from "@/components/OptionCard";

describe("OptionCard", () => {
  it("shows the current category name and saves the edited name", async () => {
    const user = userEvent.setup();
    const updateCategory = vi.fn();

    render(
      <OptionCard
        id={3}
        name="Breakfast"
        optionName="Category"
        updateAction={updateCategory}
        deleteAction={vi.fn()}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Edit Breakfast" }));
    const input = screen.getByRole("textbox", { name: "Category name" });
    expect(input).toHaveValue("Breakfast");

    await user.clear(input);
    await user.type(input, "  Brunch  ");
    await user.click(screen.getByRole("button", { name: "Save Category" }));

    expect(updateCategory).toHaveBeenCalledWith(3, "Brunch");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("cancels a tag edit without saving changes", async () => {
    const user = userEvent.setup();
    const updateTag = vi.fn();

    render(
      <OptionCard
        id={1}
        name="Warm"
        optionName="Tag"
        updateAction={updateTag}
        deleteAction={vi.fn()}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Edit Warm" }));
    await user.type(screen.getByRole("textbox", { name: "Tag name" }), " food");
    await user.click(screen.getByRole("button", { name: "Cancel" }));

    expect(updateTag).not.toHaveBeenCalled();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Warm" })).toBeVisible();
  });

  it("deletes the selected tag by ID", async () => {
    const user = userEvent.setup();
    const deleteTag = vi.fn();

    render(
      <OptionCard
        id={7}
        name="Cold"
        optionName="Tag"
        updateAction={vi.fn()}
        deleteAction={deleteTag}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Delete Cold" }));

    expect(deleteTag).toHaveBeenCalledWith(7);
  });
});
