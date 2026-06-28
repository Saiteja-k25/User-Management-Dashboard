# User Management Dashboard

A simple web application where users can view, add, edit, and delete user details from a mock backend API url and a clean, responsive admin dashboard for managing user records. Supports full CRUD operations against [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) : https://jsonplaceholder.typicode.com/users

## Live Demo

> _Add your deployed URL here after deploying to Vercel/Netlify_

## Features

- **View** — Fetches and displays all users in a sortable table
- **Search** — Real-time search across first name, last name, and email
- **Filter** — Popup panel to filter by any field or department
- **Sort** — Click any column header to sort ascending/descending
- **Pagination** — Configurable row limits: 10, 25, 50, or 100 per page
- **Add User** — Modal form with client-side validation
- **Edit User** — Pre-populated form with PUT to API on save
- **Delete User** — Confirmation prompt before sending DELETE request
- **Error Handling** — All API calls are wrapped in try/catch with visible alerts
- **Responsive** — Works cleanly on mobile, tablet, and desktop

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 + Vite | UI framework and build tooling |
| Axios | HTTP client for API calls |
| Plain CSS | Styling (no UI framework dependency) |

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
git clone <your-repo-url>
cd user-management-dashboard
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── api/
│   └── userService.js      # Axios wrapper — get, create, update, delete
├── components/
│   ├── Header.jsx           # Top bar with branding and Add User button
│   ├── SearchBar.jsx        # Controlled search input
│   ├── FilterPopup.jsx      # Modal with multi-field filter controls
│   ├── UserTable.jsx        # Table shell with sortable column headers
│   ├── UserRow.jsx          # Individual table row with Edit/Delete
│   ├── UserForm.jsx         # Add & Edit modal with validation
│   ├── ConfirmDelete.jsx    # Delete confirmation modal
│   └── Pagination.jsx       # Page controls and row-size selector
├── hooks/
│   └── useUsers.js          # Fetches users on mount, exposes state setters
├── utils/
│   ├── constants.js         # API_URL, DEPARTMENTS, PAGE_SIZES
│   └── validators.js        # Form validation logic
├── App.jsx                  # Root component — state, handlers, layout
├── index.css                # All styles
└── main.jsx                 # React entry point
```

## Engineering Assumptions

### Name Splitting

JSONPlaceholder returns a single `name` string (e.g. `"Leanne Graham"`). This is split on the first space to derive `firstName` and `lastName`. Names with multiple parts (e.g. `"Clementina DuBuque"`) are handled correctly — the last segment becomes the last name.

### Department Assignment

JSONPlaceholder has no department field. A department is deterministically assigned from `["Engineering", "Marketing", "Sales", "HR", "Finance"]` using `(id - 1) % 5`. This keeps the mapping stable across page reloads.

### API Persistence

JSONPlaceholder simulates responses but does not persist data. Add/edit/delete operations still hit the real endpoint (HTTP 201, 200, 200 respectively), but all state changes are reflected immediately in local React state to give accurate UI feedback.

### Locally Added Users

JSONPlaceholder always returns `id: 11` for POST responses. To avoid ID collisions in local state, newly added users are assigned incrementing IDs starting from 11, tracked in component state.

## Challenges

- **No real persistence** — JSONPlaceholder is read-only, so all mutations are local-only after the API call. This is documented in the UI implicitly — the data resets on refresh, which is expected behavior for a mock API.
- **Name fields** — The API has no first/last name split, so the split logic needs to handle edge cases like single-word names or names with multiple spaces.

## Future Improvements

- Replace JSONPlaceholder with a real backend (Node.js + PostgreSQL or Firebase) for actual persistence
- Add authentication (JWT or OAuth) to protect admin routes
- Implement optimistic updates with rollback on API failure
- Add server-side pagination for large datasets
- Unit tests for validators and the `useUsers` hook
- Dark mode toggle
