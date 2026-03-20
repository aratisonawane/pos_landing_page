# Project Knowledge Transfer (KT)

## 1. Project Overview

This project is a **React** application built with **Vite**. It serves as a landing page and potentially a frontend for a POS (Point of Sale) system. It uses **Tailwind CSS** for styling and **Axios** for API communication.

## 2. Folder Structure

The project follows a standard React+Vite structure with organized directories in `src/`.

```
pos_landing_page/
├── public/                 # Static assets served directly (images, icons)
├── src/                    # Main source code
│   ├── api/                # API communication logic
│   │   └── Network.js      # Centralized Axios instance & error handling
│   ├── assets/             # Imported assets (images, fonts)
│   ├── components/         # Reusable UI components (Buttons, Inputs, etc.)
│   ├── context/            # React Contexts (e.g., ProtectedPlanRoute)
│   ├── lib/                # Libraries/Utilities (e.g., shadcn utils)
│   ├── pages/              # Main route components/Pages
│   │   ├── Home.jsx        # Main Landing Page
│   │   └── ...             # Other feature pages
│   ├── store/              # State management utilities
│   │   └── AuthStore.js    # LocalStorage wrappers for user data
│   ├── utils/              # Helper functions and static data
│   ├── App.jsx             # Main App component (Routing usually defined here)
│   ├── main.jsx            # Entry point (mounts App to DOM)
│   └── index.css           # Global styles (Tailwind imports)
├── .env                    # Environment variables
├── vite.config.js          # Vite configuration
└── package.json            # Dependencies and scripts:
```

## 3. How to Debug & Find Things

### A. Network & API Issues

**Where:** `src/api/Network.js`

- **Centralized Request Logic:** All API calls go through the `apiClient` created here.
- **Interceptors:**
  - **Request Interceptor:** Automatically attaches the `Authorization: Bearer <token>` header if `userToken` exists in LocalStorage.
  - **Response Interceptor:** Handles global errors (like 401 Unauthorized logging the user out).
- **Error Handling:** The `getErrorMessage` function maps HTTP status codes (400, 401, 500, etc.) to user-friendly messages.
- **Debugging Tip:** If an API call fails inexplicably, check the `catch` block in `Network.js`. It logs errors to the console in development mode.

### B. Authentication & User Data

**Where:** `src/store/AuthStore.js` and `localStorage`

- **Token Storage:** The JWT token is stored in `localStorage` under the key `userToken`.
- **User Info:** User details are stored under `userData`.
- **Debugging Tip:** If a user appears "logged out" or requests fail with 401:
  1.  Check Application > Local Storage in DevTools.
  2.  Verify `userToken` is present and valid.

### C. UI & Styling Issues

**Where:** `src/pages/` and `src/components/`

- **Pages:** Main views are in `src/pages`. For example, `Home.jsx` contains the logic for the landing page forms and sections.
- **Components:** Small reusable parts (like `Input.jsx`, `Scroll_to_top.jsx`) are in `src/components`.
- **Styling:** Uses Tailwind CSS. Layout issues are usually found in the `className` strings within these files.

### D. Form Validation & Logic

**Where:** Inside individual Page components (e.g., `Home.jsx`)

- Examples like `Home.jsx` contain local state for forms (`formData`, `formErrors`) and validation functions (`validate()`).
- **Debugging Tip:** If a form isn't submitting:
  1.  Check the `validate()` function logic.
  2.  Check the `Network()` call within the `handleSubmit` function.

### E. Plans & Payment Logic

**Where:** `src/pages/plan/Plan.jsx`

- **Listing Plans:** Fetches plans via `subscription/list-plans`.
- **Purchasing:**
  - Initiates via `trial-payment/setup` (for new users) or `subscription/upgrade-plan` (for upgrades).
  - Uses **Razorpay** (`initializeRazorpayPayment` in `src/utils/razorpay.js`) for the actual payment UI.
  - Verifies payment via `trial-payment/verification` or `subscription/verify-upgrade`.
- **Protected Access:** The `/plans` route is wrapped in `<ProtectedPlanRoute>` (`src/context/ProtectedPlanRoute.jsx`), which redirects to `/authentication` if the user is not logged in.
- **Debugging Tip:**
  - If payment modal doesn't open: Check console for Razorpay initialization errors.
  - If "Processing..." gets stuck: Check if the verification API call (`verifyEndpoint`) failed or if `window.location.reload()` is being blocked.

## 4. Key Workflows

- **Adding a new API call:** Import `Network` from `src/api/Network.js` and call it: `await Network('POST', 'endpoint', data)`.
- **Modifying the Landing Page:** Edit `src/pages/Home.jsx`. It uses sections (Hero, Features, Contact) all within one file or imported from `HomeComponents`.

* **Updating Pricing/Plans:**
  - UI changes: `src/pages/plan/Plan.jsx`.
  - Logic changes: Check `handlePurchasePlan` function in `Plan.jsx`.
