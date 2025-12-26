
# Project Report: Single Page Application with External API Integration

## 1. Technology Used
*   **Framework**: React (Version 19)
*   **Routing**: React Router DOM (Version 7)
*   **Styling**: Tailwind CSS (Utility-first framework)
*   **Icons**: FontAwesome 6.4
*   **State Management**: React Hooks (`useState`, `useEffect`, `useMemo`)
*   **Language**: TypeScript (for type safety and robust component interfaces)

**Justification**: React was selected for its declarative component-based architecture and efficient rendering. Tailwind CSS allowed for rapid, responsive UI development without writing complex custom CSS, and React Router provided a seamless SPA navigation experience.

## 2. API Selected
*   **API**: [FakeStoreAPI](https://fakestoreapi.com/)
*   **Endpoints Used**:
    *   `GET /products`: Fetch all products for the List and Favorites Pages.
    *   `GET /products/:id`: Fetch specific product details for the Detail Page.
    *   `GET /products/categories`: Fetch available categories for filtering.

## 3. Folder Structure
```text
/
├── components/          # Reusable UI elements
│   ├── Button.tsx       # Standard action button
│   ├── ErrorMessage.tsx # Reusable error state UI
│   ├── Loader.tsx        # Reusable loading spinner
│   ├── Navbar.tsx        # Persistent navigation header
│   └── ProductCard.tsx   # Catalog item summary component
├── pages/               # Top-level route views
│   ├── Home.tsx          # Landing/Welcome page
│   ├── ProductList.tsx   # Catalog with Search and Category filters
│   ├── ProductDetail.tsx # Dynamic detailed product view
│   └── Favorites.tsx     # Filtered list of liked products
├── services/            # API interaction logic
│   └── api.ts            # Fetch functions (Centralized service layer)
├── App.tsx              # Main layout, Global state, and Route definitions
├── index.tsx            # Application entry point
├── types.ts             # Application-wide TypeScript interfaces
└── metadata.json        # Application metadata
```

## 4. Page Previews (Descriptions)
*   **Home Page**: Features a hero section with a welcoming title, app description, and "View Collection" CTA.
*   **List Page**: Displays a responsive 4-column grid of product cards. Includes a search bar and category filter pills at the top.
*   **Detail Page**: Shows a split-view layout with high-resolution image, pricing, category, full description, and a back button.
*   **Favorites Page**: Displays only items the user has explicitly liked, with a friendly empty-state prompt.

## 5. Code Explanation
*   **Routing**: Defined in `App.tsx` using `HashRouter`. Routes are mapped to specific components.
*   **State Handling**: 
    *   `App.tsx` manages global state for Dark Mode and Favorites (persisted via `localStorage`).
    *   `ProductList.tsx` manages local state for products, categories, and search filters.
    *   `Favorites.tsx` filters the master product list against the global `favorites` ID array.
*   **Components**: Reusability is achieved by passing props to `Button`, `ProductCard`, and `ErrorMessage` components.

## 6. Routing Explanation
The app uses a declarative routing system:
1.  `/`: The root path renders the `Home` component.
2.  `/products`: The listing path renders the `ProductList` component.
3.  `/products/:id`: A dynamic route for specific product details.
4.  `/favorites`: A dedicated path for viewing liked products, linked via the heart icon in the Navbar.

## 7. API Integration Explanation
The API integration is isolated in `services/api.ts`. It utilizes the native `fetch` API. Error handling is managed using `try-catch` blocks within page components. Loading states are toggled before and after fetch calls.

## 8. Bonus Features Added
*   **Search Bar**: Live text filtering on titles and descriptions.
*   **Category Filter**: Dynamic pills derived from API category endpoints.
*   **Dark Mode**: System-wide theme toggle with persistent state.
*   **Favorites System**: 
    *   Heart toggle on cards that saves product IDs to `localStorage`.
    *   **Dedicated Favorites Page**: Accessible via the Navbar badge icon.
*   **Responsive Grid**: Fluid layout that adapts from 1 column (mobile) to 4 columns (desktop).

## 9. Challenges + Solutions
*   **Challenge**: Linking the navbar heart icon to a filtered view.
    *   **Solution**: Created a new `/favorites` route and associated page that reuses the fetching logic and `ProductCard` component, but filters items by the stored IDs.
*   **Challenge**: Ensuring interactive elements are accessible.
    *   **Solution**: Added `aria-label` attributes to the theme toggle and favorite heart icon for screen readers.
*   **Challenge**: User feedback for empty lists.
    *   **Solution**: Designed an "empty state" component for the Favorites page with a direct call-to-action to return to shopping.

---
**Deployment Links**: [GitHub Repository Placeholder] | [Live Demo Placeholder]
