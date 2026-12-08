# E-Commerce App

A responsive, client-side shoe storefront built with React and Vite. Browse a locally defined product catalogue, filter and search products, manage a cart and wishlist, and walk through a simulated checkout and order-tracking flow.

> **Demo application:** this project has no backend or real payment integration. Product data is bundled with the app, and checkout, payment choices, and shipment tracking are demonstrations only.

## Features

- Search products by title and filter by brand, category, price range, and color.
- Browse a “Top Sales” carousel ranked by review count.
- Open product details, mark favorites, add products to a wishlist or cart, and use the buy-now flow.
- Adjust cart quantities, remove items, clear the cart, and check out the cart together.
- Complete a demo checkout using card, UPI, or cash-on-delivery form options.
- Save profile details and use them as default shipping information.
- Review placed orders, simulate delivery-status progression, and print an invoice.
- Switch between light and dark themes.
- Persist theme, profile, wishlist, and orders in browser `localStorage`.
- Mark products as out of stock; unavailable items cannot be purchased but can be saved to the wishlist.

## Technology

- React 19 with functional components and hooks
- Vite 8 for local development and production builds
- `react-icons` for interface icons
- ESLint for linting

## Getting started

### Requirements

- Node.js and npm

### Install and run

```bash
git clone https://github.com/rautsonu1050/E-Commerce-app.git
cd E-Commerce-app
npm install
npm run dev
```

Open the local URL printed by Vite in your terminal.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with hot module replacement. |
| `npm run build` | Create the production build in `dist/`. |
| `npm run preview` | Serve the production build locally for review. |
| `npm run lint` | Run ESLint against the project. |

## How the app is organized

`src/main.jsx` mounts the React application. `src/App.jsx` is the main composition and state owner: it connects the navigation, filters, product listing, overlays, cart, checkout, wishlist, profile, and orders. Most state is held in React state and passed to child components through props. The app reads and writes selected user data to `localStorage`; cart contents are held in memory and reset on page reload.

The catalogue is the default export from `src/db/data.jsx`. Each product includes display and filter data such as its title, image URL, price, company, color, category, rating/reviews, and optional stock status. Product images are referenced by remote URLs.

The checkout and order flow is local to the browser. Submitting the form creates an order in app state and `localStorage`; selecting a payment method does not charge a payment method or contact a payment provider. Order tracking advances through demo statuses when the user selects **Simulate Next Tracking Step**.

## Project structure

```text
E-Commerce-app/
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── main.jsx
    ├── Navigation/
    │   ├── Nav.jsx
    │   └── Nav.css
    ├── Products/
    │   ├── Products.jsx
    │   └── Products.css
    ├── Recommended/
    │   ├── Recommended.jsx
    │   └── Recommended.css
    ├── Sidebar/
    │   ├── Sidebar.jsx
    │   ├── Sidebar.css
    │   ├── Category/
    │   │   ├── Category.jsx
    │   │   └── Category.css
    │   ├── Colors/
    │   │   ├── Colors.jsx
    │   │   └── Colors.css
    │   └── Price/
    │       ├── Price.jsx
    │       └── Price.css
    ├── components/
    │   ├── Banner.jsx
    │   ├── Banner.css
    │   ├── Buttons.jsx
    │   ├── BuyNowModal.jsx
    │   ├── BuyNowModal.css
    │   ├── Card.jsx
    │   ├── Card.css
    │   ├── CartDrawer.jsx
    │   ├── CartDrawer.css
    │   ├── Input.jsx
    │   ├── OrdersModal.jsx
    │   ├── OrdersModal.css
    │   ├── ProductModal.jsx
    │   ├── ProductModal.css
    │   ├── ProfileModal.jsx
    │   ├── ProfileModal.css
    │   ├── TopSales.jsx
    │   ├── TopSales.css
    │   ├── WishlistDrawer.jsx
    │   └── WishlistDrawer.css
    ├── db/
    │   └── data.jsx
    └── utils/
        └── printBill.js
```

### Key folders and files

| Path | Purpose |
| --- | --- |
| `src/App.jsx` | Owns app state, filtering, local storage, and the main storefront composition. |
| `src/Navigation/` | Search field and controls for theme, cart, wishlist, orders, and profile. |
| `src/Sidebar/` | Category, price, and color filter controls. |
| `src/Recommended/` | Brand filter buttons. |
| `src/Products/` | Product results grid and empty-results message. |
| `src/components/` | Reusable product cards, banner, carousel, drawers, and modal flows. |
| `src/db/data.jsx` | Static product catalogue. |
| `src/utils/printBill.js` | Builds and prints an order invoice in a temporary browser frame. |
| `src/main.jsx` | React entry point. |
| `src/index.css`, `src/App.css`, and component CSS files | Global and component-specific styling. |
| `index.html`, `vite.config.js` | HTML entry page and Vite configuration. |

## Browser storage

The app uses these `localStorage` entries:

| Key | Stored data |
| --- | --- |
| `theme` | Selected `light` or `dark` theme. |
| `userProfile` | Saved name, email, phone, and shipping address. |
| `favorites` | Wishlist/favorite products. |
| `orders` | Orders and their simulated tracking status. |

Cart items are not persisted between reloads. Clearing browser storage resets the saved theme, profile, wishlist, and order history.
