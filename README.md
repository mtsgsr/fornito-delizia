# Fornito Delizia

Fornito Delizia is a web app for ordering pizza in the browser. You can [open the live Fornito Delizia app](https://fd.mtsgsr.com) to try it.

If you want to inspect an existing order without placing a new one, enter `FD1001` in the header search bar.

## What the app does

You can use the app with only a name and no account.

- Browse 27 menu items across 9 flavors in **Médio**, **Grande**, and **Gigante** sizes.
- Calculate an estimated delivery time from the neighborhood you select.
- Add priority for an extra 20% of the cart subtotal during checkout or after you place the order.
- Save orders in `localStorage` and look them up by order ID.

## Stack

The project uses these libraries and tools.

- React 18 and TypeScript
- Redux Toolkit and React Redux
- React Router v7
- Tailwind CSS
- Vite, ESLint, and pnpm

## Run the app locally

The app reads menu and neighborhood data from `src/data/menu.json` and `src/data/neighborhoods.json`. It stores orders in `localStorage`, so you do not need a `.env` file or an external database.

Follow these steps to start the development server.

1. Clone the repository.

   ```bash
   git clone https://github.com/mtsgsr/fornito-delizia.git
   cd fornito-delizia
   ```

2. Install the dependencies.

   ```bash
   pnpm install
   ```

3. Start Vite in development mode.

   ```bash
   pnpm dev
   ```

## Scripts

Run these commands from the repository root to verify the project.

- `pnpm build`: Type-check with `tsc` and build production assets into `dist`.
- `pnpm lint`: Run ESLint across the repository.
