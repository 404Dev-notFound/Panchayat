# Panchayati AI

Panchayati AI is a full-stack, modular web application designed to help housing societies organize communication and management. Residents can simply report problems (via voice or text), and the system automatically categorizes and tracks the issues.

## Tech Stack
- **Framework:** Next.js (App Router)
- **Database (Hybrid):** MongoDB (flexible data) + SQL Server (structured analytics/logs)
- **Styling:** Tailwind CSS V4
- **Analytics:** PostHog + Mixpanel
- **Icons:** Lucide React

## Environment Variables
Create a `.env.local` file in the root of the project with the following keys:

```ini
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/panchayati_ai

# SQL Server Connection
SQL_USER=sa
SQL_PASSWORD=your_password
SQL_DATABASE=panchayati_ai_db
SQL_SERVER=localhost

# Analytics
POSTHOG_KEY=phc_placeholder
NEXT_PUBLIC_POSTHOG_HOST=https://app.posthog.com
MIXPANEL_TOKEN=placeholder_token

# Payments
STRIPE_SECRET_KEY=sk_test_placeholder
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_placeholder

# Security
JWT_SECRET=super_secret_key_change_in_production
```

## Setup & Run Commands

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run in development mode:**
   ```bash
   npm run dev
   ```
   *Open [http://localhost:3000](http://localhost:3000) to view it in the browser.*

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Start production server:**
   ```bash
   npm run start
   ```

## Folder Structure Explanation
```
panchayat/
├── src/
│   ├── app/                # Next.js App Router root
│   │   ├── (main)/         # Main layout group (Dashboard, Complaints, etc.)
│   │   ├── api/            # Backend API routes
│   │   ├── globals.css     # Global styles and Tailwind configs
│   │   └── page.tsx        # Entry Screen (Animated dot ball)
│   ├── components/         # Reusable UI components
│   ├── constants/          # Application constants
│   ├── controllers/        # App logic for APIs
│   ├── db/                 # Database initialization and schemas
│   │   ├── mongodb/
│   │   └── sqlserver/
│   ├── middlewares/        # Security and auth wrappers
│   ├── models/             # DB schema models
│   ├── routers/            # Extended app routers routing logic
│   └── utils/              # Utility/helper functions
├── .github/workflows/      # CI/CD pipelines
└── public/                 # Static assets
```

## Deployment Steps
1. Push the code to the GitHub repository: `https://github.com/404Dev-notFound/Panchayat.git`
2. The GitHub Action (`.github/workflows/ci.yml`) will automatically run linting and build tests.
3. Deploy to a platform like Vercel or AWS Amplify by connecting the GitHub repository. Ensure `.env.local` variables are mapped to the deployment host's environment settings.
