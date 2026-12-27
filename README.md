# one-list

one-list is a product catalog web app. Users sign up, log in, and manage a catalog of products in a dashboard, where they can browse, search, filter and sort products and open each product to see its details and variants.

This repository is a monorepo with two apps:

- **`frontend/`**: a Next.js app
- **`backend/`**: an Express REST API

## Features

- Sign up and log in with an email and password, or with Google
- Password reset with a one-time code sent by email
- A product list with search, filters, sorting and pagination
- A product details page with the product's variants
- A Postman collection in `backend/postman/` that documents every API route

## Tech stack

| Frontend | Backend |
| --- | --- |
| Next.js 15, React 19 | Node.js, Express 5 |
| TypeScript | TypeScript |
| Tailwind CSS 4, Radix UI | MongoDB with Mongoose |
| Zustand, Zod, Axios | Redis (token blacklist) |
| Vitest, Playwright | Passport (Google login) |
| | Resend (email), Cloudflare R2 (images), Shopify API |
| | Vitest, Supertest |

Both apps use ESLint and Prettier, and Husky runs checks before every commit.

## Getting started

### Requirements

- [Node.js](https://nodejs.org/) 18.18 or newer. GitHub Actions uses the latest LTS version.
- Access to a MongoDB database. This project uses MongoDB Atlas.
- Redis running on your computer. On macOS, install it with `brew install redis` and start it with `brew services start redis`.

### 1. Clone the repository

```bash
git clone https://github.com/Eniola-Codes/One-list.git one-list
cd one-list
```

### 2. Set up the backend

```bash
cd backend
cp .env.example .env
npm install
```

Open `backend/.env` and fill in your own values (see [Environment variables](#environment-variables)), then start the API:

```bash
npm run dev
```

The API runs at `http://localhost:8080`.

### 3. Set up the frontend

In a second terminal:

```bash
cd frontend
cp .env.example .env
npm install
```

Open `frontend/.env` and fill in your own values (see [Environment variables](#environment-variables)), then start the app:

```bash
npm run dev
```

The app opens at `http://localhost:3000`.

`npm install` in `frontend` also turns on the pre-commit hook for the whole repository. Run it before your first commit.

## Environment variables

Each app reads its own `.env` file. Copy `.env.example` to `.env` in that folder and fill in your values. `.env` is ignored by Git, so never commit it. The example files are safe to commit because they contain names only.

### Backend (`backend/.env`)

| Name | Description |
| --- | --- |
| `NODE_ENV` | `development` on your computer, `production` when deployed |
| `PORT` | Port for the API. Use `8080` |
| `MONGODB_CONNECTION` | MongoDB connection string for the app |
| `MONGODB_TEST_CONNECTION` | MongoDB connection string for the integration tests |
| `REDIS_URL` | Redis connection string. On your computer, `redis://127.0.0.1:6379` |
| `JWT_SECRET` | Secret used to sign login tokens |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google OAuth credentials |
| `GOOGLE_CALLBACK_URL` | Google OAuth redirect URL, `http://localhost:8080/auth/google/callback` |
| `APPLICATION_URL` | The backend's own URL, `http://localhost:8080` |
| `FRONTEND_APPLICATION_URL` | The frontend's URL, `http://localhost:3000` |
| `RESEND_API_KEY` | API key for sending emails with Resend |
| `RESEND_EMAIL_USER` | Email address that emails are sent from. Its domain must be verified in Resend |
| `R2_ENDPOINT`, `R2_BUCKET_NAME`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY` | Cloudflare R2 storage for product images |
| `R2_PUBLIC_URL`, `R2_DEFAULT_IMAGE_URL` | Public image URL and the fallback image |
| `SHOPIFY_APP_CLIENT_ID`, `SHOPIFY_APP_CLIENT_SECRET`, `SHOPIFY_APP_ACCESS_TOKEN` | Shopify app credentials |
| `TEST_EMAIL` | Test account email. Its password reset code is always `123456`, so the tests don't need a real inbox |

### Frontend (`frontend/.env`)

| Name | Description |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Backend API URL, `http://localhost:8080/api` |
| `NEXT_PUBLIC_GOOGLE_CALLBACK_URL` | Google login URL on the backend, `http://localhost:8080/auth/google` |
| `JWT_SECRET` | Must match the backend's `JWT_SECRET` |
| `IMAGE_HOSTNAME` | Host that serves product images, without `https://`. It is read when the app is built, so rebuild after changing it |
| `BASE_URL` | URL the end-to-end tests open, `http://localhost:3000` |
| `TEST_EMAIL` | Same test account email as the backend |

## Scripts

Run these inside `frontend/` or `backend/`.

| Command | Frontend | Backend |
| --- | --- | --- |
| `npm run dev` | Start the development server | Start the API with nodemon |
| `npm run build` | Build the app | Compile TypeScript to `dist/` |
| `npm run start` | Run the built app | Run the compiled API |
| `npm run lint` | Check the code with ESLint | Check the code with ESLint |
| `npm run format` | Format the code with Prettier | Format the code with Prettier |
| `npm test` | Run unit tests in watch mode | Run unit and integration tests in watch mode |
| `npm run test:coverage` | Run unit tests with a coverage report | Run tests once with a coverage report |
| `npm run e2e` | Run the end-to-end tests | Not available |
| `npm run test:run` | Not available | Run tests once |

## Testing

**Frontend unit tests** use Vitest and React Testing Library:

```bash
cd frontend
npm test -- --run
```

**Backend tests** use Vitest and Supertest. The integration tests connect to the database in `MONGODB_TEST_CONNECTION` and to Redis, so Redis must be running:

```bash
cd backend
npm run test:run
```

**End-to-end tests** use Playwright and run in a real browser against the running app. The first time, install the browser and build the frontend:

```bash
cd frontend
npx playwright install
npm run build
```

Then, with the backend running, start the tests:

```bash
npm run e2e
```

The tests start the built frontend themselves. To see the HTML report afterwards, run `npx playwright show-report`.

## Pre-commit checks

When you commit, the hook in `.husky/pre-commit` checks each app whose files changed:

- **Backend:** format, lint, build and tests
- **Frontend:** format, lint, build, unit tests and end-to-end tests

A frontend commit therefore takes a few minutes, and the backend must be running for the end-to-end tests.

## Continuous integration

GitHub Actions runs the workflows in `.github/workflows/`:

- **`ci.yml`** runs on every push and pull request. It lints, tests and builds the frontend and the backend.
- **`preview.yml`** runs on every pull request. It deploys a Vercel preview and runs the end-to-end tests against it.
- **`production.yml`** runs when `main` changes. It deploys to production and runs the end-to-end tests against the live site.

These workflows read their values from GitHub environments, not from the `.env` files.

## Deployment

- The frontend is deployed to [Vercel](https://vercel.com/) with **Root Directory** set to `frontend`.
- The backend is deployed to [Render](https://render.com/) with **Root Directory** set to `backend`.

## Project structure

```text
one-list/
├── .github/workflows/   GitHub Actions workflows
├── .husky/              Pre-commit hook
├── backend/
│   ├── postman/         API collection and environments
│   └── src/
│       ├── controllers/ Route handlers
│       ├── middleware/  Authentication and validation
│       ├── models/      Mongoose models
│       ├── routes/      API routes and integration tests
│       └── services/    Email, Google, Redis, R2 and Shopify
└── frontend/
    ├── e2e/             Playwright tests
    └── src/
        ├── app/         Pages and routes
        ├── components/  UI components
        └── lib/         Helpers, constants and data
```
