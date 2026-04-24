# Assignment Frontend

React and Vite frontend for the assignment app. It contains a multi-step registration form built with `react-hook-form` and `zod`, then submits the final payload to the backend API.

## Tech Stack

- React
- Vite
- react-hook-form
- Zod
- Tailwind CSS 4

## Features

- Three-step registration flow
- Step-wise validation before moving forward
- Password confirmation validation
- Profile image file selection
- Role selection and terms acceptance
- API submission to the backend

## Project Structure

```text
assignment-frontend/
|-- public/
|-- src/
|   |-- assets/
|   |-- components/
|   |-- hooks/
|   |-- lib/
|   `-- schemas/
|-- index.html
|-- package.json
|-- vite.config.js
`-- README.md
```

## Prerequisites

- Node.js 18 or newer
- npm

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env` file in `assignment-frontend` if you need to point to a different backend:

```env
VITE_API_BASE_URL=http://localhost:5000
```

If this variable is not set, the frontend uses `http://localhost:5000`.

## Available Scripts

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run ESLint:

```bash
npm run lint
```

The Vite dev server runs on `http://localhost:5173` by default.

## Form Flow

### Step 1: Personal Information

- Full name
- Email
- Phone number

### Step 2: Account Details

- Password
- Confirm password

### Step 3: Additional Details

- Profile image
- Role
- Terms acceptance

## Validation Rules

- `fullName`: minimum 3 characters
- `email`: must be valid
- `phoneNumber`: 10 to 15 digits, digits only
- `password`: minimum 8 characters, includes one uppercase letter and one number
- `confirmPassword`: must match password
- `profileImage`: required, PNG or JPEG only
- `role`: required
- `termsAccepted`: must be checked

## API Integration

The frontend currently submits registration data to:

- `POST /api/auth/register`

It sends the selected image filename, not a binary upload. The payload shape is:

```json
{
  "fullName": "Ada Lovelace",
  "email": "ada@example.com",
  "phoneNumber": "9876543210",
  "password": "Password1",
  "confirmPassword": "Password1",
  "profileImage": "avatar.png",
  "role": "frontend-engineer",
  "termsAccepted": true
}
```

## Run With Backend

1. Start the backend in `assignment-backend` with `npm run dev`.
2. Start the frontend in `assignment-frontend` with `npm run dev`.
3. Open `http://localhost:5173`.

## Notes

- API requests are sent with `credentials: "include"` so backend cookie-based auth can work.
- The main form logic lives in `src/components/StepperForm.jsx`.
- The validation schema and step definitions live in `src/schemas/registerSchema.js`.
