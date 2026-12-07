# Food App

_A little less thinking about what to eat._

Currently going by the very imaginative name of Food App, this project is a mobile-first personal menu that helps reduce the mental effort of deciding what to eat. Rather than searching for new recipes or trying to remember what is available at home, users build a collection of foods and meals they already enjoy and narrow it down based on what sounds good in the moment.

## Motivation

I started this project because I wanted a better way to answer a simple but recurring question: **What sounds good to eat right now?**

A grocery list tells me what I need to buy, and a recipe app tells me what I could make, but neither gives me a clear view of my own everyday options. I wanted something more like a personal menu that changes as food becomes available or runs out.

The goal is to make food decisions easier without creating another system that requires constant upkeep. Availability is intentionally tracked as a simple yes/no value rather than an ingredient-level inventory, and users can organize foods in whatever way makes sense to them.

## Features

| Feature             | Description                                                                                                   |
| ------------------- | ------------------------------------------------------------------------------------------------------------- |
| Menu                | Browse foods currently available to eat.                                                                      |
| Library             | View and search the full food collection, including unavailable items.                                        |
| Grocery List        | Keep track of foods and meals to purchase.                                                                    |
| Categories and tags | Organize foods using categories and personalized descriptors such as `Easy`, `Warm`, or `Comfort Food`.       |
| Filtering           | Narrow a list by one category and any combination of tags. Items must match all selected tags.                |
| Food management     | Create and edit foods, assign multiple categories and tags, and update availability and grocery list status.  |
| Tag management      | Create and delete personal tags from Settings.                                                                |
| User accounts       | Sign up, sign in, and sign out using email and password, with food collections scoped to individual accounts. |

For example, a user looking for a quick, warm lunch can select the Lunch category and the Easy and Warm tags to see only matching foods that are currently available.

## Technology Stack

| Layer          | Technologies                                    |
| -------------- | ----------------------------------------------- |
| Application    | Next.js 16 (App Router), React 19, TypeScript   |
| Styling        | CSS Modules, CSS custom properties, React Icons |
| Database       | PostgreSQL, Prisma ORM 7                        |
| Authentication | Better Auth with the Prisma adapter             |
| Testing        | Vitest, React Testing Library, jsdom            |
| Code quality   | ESLint, TypeScript                              |

## Architecture

The application uses a full-stack Next.js architecture with server-side data access and client-side interactions.

- **Server Components** retrieve the authenticated user's data and pass the relevant food collection to the interface.
- **Client Components** manage interactive features such as category selection, tag filtering, search, and food forms. Filtering is performed locally so users can narrow their options without making a database request for every selection.
- **Server Actions** handle food and tag mutations, validate inputs, retrieve the current user from the session, and revalidate affected routes.
- **Database helpers** centralize Prisma queries and scope food, category, and tag operations to the associated user.

### Data Model

The core entities are:

- `User` — owns a personal food collection, categories, and tags.
- `Item` — represents a food or meal, including its availability and grocery list status.
- `Category` — groups foods into broader classifications, such as breakfast or dinner.
- `Tag` — describes foods by user-defined characteristics, such as effort, mood, or temperature.

The Menu and Grocery List are different views of the same food collection, rather than separate collections that need to be maintained independently.

## Project Status

Food App is actively under development. The core food collection, Menu, Library, Grocery List, and authentication flows are implemented. The current focus is completing the remaining food management workflows and testing the application on mobile devices.

## License

This project is licensed under the [MIT License](LICENSE).
