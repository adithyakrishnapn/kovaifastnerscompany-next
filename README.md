This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Project Overview

This is a complete Next.js rebuild of the Kovai Fastners Company website with Firebase integration, admin panel, and modern features.

**For detailed setup instructions, see [PROJECT-SETUP.md](./PROJECT-SETUP.md)**

## Getting Started

First, install dependencies and set up environment variables:

```bash
npm install
cp .env.example .env.local
# Add your Firebase credentials to .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Quick Admin Setup

1. Go to http://localhost:3000/admin/login
2. Sign in with a Firebase authenticated email
3. Access the admin dashboard for managing products, enquiries, and gallery

## Key Features

- ✅ Firebase Authentication & Firestore Database
- ✅ Admin Dashboard (Products, Enquiries, Gallery Management)
- ✅ Contact Form with Email Notifications
- ✅ Responsive Design (Bootstrap 5 + Tailwind CSS)
- ✅ TypeScript Support
- ✅ SEO Optimized Pages
- ✅ Production Ready Deployment

## Configuration

See [PROJECT-SETUP.md](./PROJECT-SETUP.md) for:
- Detailed project structure
- Firebase setup instructions
- Environment variables configuration
- Firestore rules
- Deployment guides

## Tech Stack

- **Framework**: Next.js 16.2.4
- **Runtime**: React 19
- **Database**: Firebase Firestore
- **Auth**: Firebase Authentication
- **Styling**: Tailwind CSS, Bootstrap 5
- **Language**: TypeScript

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
