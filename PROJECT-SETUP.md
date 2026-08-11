# Kovai Fastners Company - Next.js Website

Complete Next.js implementation of Kovai Fastners Company website with Firebase integration, admin panel, and advanced features.

## Project Structure

```
kovaifasteners-next/
├── app/
│   ├── admin/
│   │   ├── layout.tsx          # Admin layout
│   │   ├── page.tsx            # Admin dashboard
│   │   ├── login/page.tsx       # Admin login
│   │   ├── logout/page.tsx      # Admin logout
│   │   ├── products/page.tsx    # Product management
│   │   ├── enquiries/page.tsx   # Enquiry management
│   │   └── gallery/page.tsx     # Gallery management
│   ├── api/
│   │   ├── contact/route.ts     # Contact form API
│   │   └── health/route.ts      # Health check endpoint
│   ├── about/page.tsx           # About page
│   ├── products/page.tsx        # Products page
│   ├── gallery/page.tsx         # Gallery page
│   ├── catalog/page.tsx         # Catalog page
│   ├── contact/page.tsx         # Contact page
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home page
│   ├── globals.css              # Global styles
│   └── providers.tsx            # App providers (AuthProvider)
├── components/
│   ├── Navbar.tsx               # Navigation bar
│   ├── Footer.tsx               # Footer
│   └── Spinner.tsx              # Loading spinner
├── context/
│   └── AuthContext.tsx          # Firebase auth context
├── lib/
│   ├── firebase.ts              # Firebase client config
│   └── firebaseAdmin.ts         # Firebase admin config
├── public/
│   ├── img/                     # Images (logo, favicon, etc.)
│   ├── css/                     # Stylesheets
│   ├── js/                      # JavaScript libraries
│   └── lib/                     # Third-party libraries
├── .env.example                 # Environment variables template
├── .env.local                   # Environment variables (local)
├── middleware.ts                # Next.js middleware
└── package.json                 # Dependencies
```

## Features

- ✅ **Firebase Integration**
  - Firebase Authentication (Email/Password)
  - Firestore Database
  - Firebase Storage
  
- ✅ **Admin Panel**
  - Secure login/logout
  - Product management (CRUD)
  - Enquiry management
  - Gallery management
  
- ✅ **Contact Form**
  - Email notifications via Resend or Nodemailer
  - Enquiry storage in Firestore
  - Form validation
  
- ✅ **Responsive Design**
  - Bootstrap 5
  - Tailwind CSS
  - Mobile-friendly
  
- ✅ **SEO Optimized**
  - Meta tags
  - Structured data
  - Sitemap support

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Firebase account
- Resend API key (optional, for email notifications)

### Installation

1. **Clone and setup**
   ```bash
   cd kovaifasteners-next
   npm install
   ```

2. **Configure environment variables**
   ```bash
   # Copy the example file
   cp .env.example .env.local
   
   # Edit .env.local with your Firebase credentials
   ```

3. **Get Firebase Credentials**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project or use existing one
   - Get web app credentials from Project Settings
   - Copy the values to `.env.local`

4. **Set up Firestore**
   - In Firebase Console, create Firestore database
   - Set security rules (see below)

5. **Run development server**
   ```bash
   npm run dev
   ```
   
   Open [http://localhost:3000](http://localhost:3000)

## Configuration

### Environment Variables

Create `.env.local` file:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id

# Firebase Admin SDK
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_PRIVATE_KEY=your_private_key
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@your_project.iam.gserviceaccount.com
FIREBASE_DATABASE_URL=https://your_project.firebaseio.com

# Email Service (Resend)
RESEND_API_KEY=your_resend_api_key
CONTACT_EMAIL=kovaifastners@yahoo.com
VISITOR_NOTIFICATION_EMAIL=websitecrackerkfc@gmail.com

# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

### Firebase Firestore Rules

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Public collections
    match /products/{document=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    match /enquiries/{document=**} {
      allow read: if request.auth != null;
      allow write: if true;
      allow delete: if request.auth != null;
    }
    
    match /gallery/{document=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    // Deny all other access
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

## Usage

### Admin Panel

1. **Access Admin**
   - Navigate to `/admin/login`
   - Login with Firebase credentials

2. **Manage Products**
   - Go to Admin Dashboard → Products
   - Add, edit, or delete products

3. **View Enquiries**
   - Go to Admin Dashboard → Enquiries
   - View customer messages
   - Update status (New/Replied/Closed)

### Contact Form

Users can submit enquiries via `/contact` page. Messages are stored in Firestore and optionally emailed via Resend.

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel login
vercel
```

Add environment variables in Vercel dashboard.

### Other Platforms

1. Build the project:
   ```bash
   npm run build
   ```

2. Start production server:
   ```bash
   npm start
   ```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Technologies Used

- **Framework**: Next.js 16.2.4
- **React**: 19.2.4
- **Database**: Firebase Firestore
- **Authentication**: Firebase Auth
- **Styling**: Tailwind CSS 4, Bootstrap 5
- **UI Components**: Bootstrap Icons
- **Animations**: Animate.css, WOW.js
- **Email**: Resend or Nodemailer
- **Type Safety**: TypeScript

## File Structure Details

### API Routes

- **POST `/api/contact`** - Submit contact form
  - Body: `{ name, email, subject, message }`
  - Returns: Success/error message

- **GET `/api/health`** - Health check endpoint
  - Returns: Status and timestamp

### Authentication

All authentication is handled through Firebase Auth context (`context/AuthContext.tsx`). Admin routes are protected client-side via the `useAuth()` hook.

## Troubleshooting

### "Firebase configuration is incomplete"
- Check all `NEXT_PUBLIC_FIREBASE_*` variables are set in `.env.local`
- Verify Firebase project settings

### Admin login not working
- Ensure Firebase Authentication is enabled in Firebase Console
- Check Firestore security rules allow read/write for authenticated users

### Contact form not sending emails
- Verify `RESEND_API_KEY` is set in `.env.local`
- Check Resend account has email verified
- Verify `CONTACT_EMAIL` is set correctly

## Support

For issues or questions:
- Email: kovaifastners@yahoo.com
- Phone: +91 9842256664, +91 9842296662

## License

Private project for Kovai Fastners Company
