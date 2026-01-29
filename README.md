# 💎 GemCertify - Premium Gem Certification Website

A fully functional, production-ready gem certification website with luxury brown & white theme, built with Next.js 16 and Prisma.

## ✨ Features

### 🏠 Public Features
- **Home Page**: Animated hero section, trust badges, services preview, testimonials carousel, vlogs preview
- **About Page**: Company story, milestones, statistics, and values
- **Services Page**: Comprehensive gem certification services overview
- **Gemology Page**: Educational content about gemstone science
- **Gem Identification**: 5-digit certificate verification with animated loader
- **Contact Page**: Contact form with validation
- **Vlogs Page**: Video gallery with modal player and search/filter

### 🔐 Admin Panel
- **Secure Authentication**: JWT-based auth with encrypted passwords
- **Dashboard Overview**: Statistics for certificates, vlogs, popups, welcome screens
- **Certificates CRUD**: Add, edit, delete certificates with 5-digit validation
- **Bulk Upload**: Upload multiple certificates via JSON
- **Vlogs Manager**: Full CRUD for video content
- **Popup System**: Create and manage promotional popups
- **Welcome Screen**: Admin-controlled welcome overlay
- **Profile Management**: Update email, name, and password

### 🎨 Design & UX
- **Luxury Brown & White Theme**: Premium color palette with deep brown, cream white, and soft gold accents
- **Glassmorphism Effects**: Modern glass-card components
- **Smooth Animations**: Framer Motion transitions and micro-interactions
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Animated Loaders**: Custom loaders and skeleton UI
- **Toast Notifications**: User feedback system

## 🛠️ Technology Stack

- **Frontend**: Next.js 16, React 19, TypeScript 5
- **Styling**: Tailwind CSS 4, shadcn/ui components
- **Animations**: Framer Motion
- **Database**: Prisma ORM with SQLite
- **Authentication**: JWT with bcryptjs
- **State Management**: Zustand, React hooks
- **Icons**: Lucide React

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ or Bun
- npm, yarn, or bun

### Installation

```bash
# Install dependencies
bun install

# Start development server
bun run dev

# Build for production
bun run build

# Start production server
bun run start
```

The application will be available at `http://localhost:3000`

## 📖 Usage Guide

### First-Time Setup

1. **Register Admin Account**
   - Navigate to `/admin/register`
   - Fill in name, email, and password (minimum 6 characters)
   - Click "Register" to create your account

2. **Access Admin Dashboard**
   - Navigate to `/admin/login`
   - Enter your credentials
   - Access the full admin panel

### Adding Certificates

1. Go to **Admin Dashboard** → **Certificates** tab
2. Click **Add Certificate**
3. Enter:
   - Certificate Number (exactly 5 digits, e.g., 12345)
   - Image URL (public URL to certificate image)
4. Click **Add Certificate**

### Verifying Certificates

1. Navigate to `/gem-identification`
2. Enter a 5-digit certificate number
3. Click **Verify**
4. View the certificate if valid

### Managing Vlogs

1. Go to **Admin Dashboard** → **Vlogs** tab
2. Click **Add Vlog**
3. Enter:
   - Title
   - Description
   - Video URL (YouTube embed URL)
4. Click **Add Vlog**

### Creating Popups

1. Go to **Admin Dashboard** → **Popups** tab
2. Click **Add Popup**
3. Enter:
   - Title
   - Message
   - Image URL (optional)
4. Click **Add Popup**
5. The popup will appear on the homepage

### Setting Welcome Screen

1. Go to **Admin Dashboard** → **Welcome Screen** tab
2. Click **Add Welcome Screen**
3. Enter:
   - Title
   - Banner Image URL
4. Click **Add Welcome Screen**
5. Clear browser localStorage to see it again: `localStorage.clear()`

## 📁 Project Structure

```
src/
├── app/
│   ├── about/
│   │   └── page.tsx           # About page
│   ├── admin/
│   │   ├── dashboard/
│   │   │   └── page.tsx       # Admin dashboard
│   │   ├── login/
│   │   │   └── page.tsx       # Admin login
│   │   └── register/
│   │       └── page.tsx       # Admin registration
│   ├── api/
│   │   ├── auth/              # Authentication APIs
│   │   ├── certificates/      # Certificate management APIs
│   │   ├── vlogs/             # Vlog management APIs
│   │   ├── popup/             # Popup management APIs
│   │   ├── welcome-screen/    # Welcome screen APIs
│   │   └── admin/             # Admin profile APIs
│   ├── contact/
│   │   └── page.tsx           # Contact page
│   ├── gem-identification/
│   │   └── page.tsx           # Certificate verification page
│   ├── gemology/
│   │   └── page.tsx           # Gemology education page
│   ├── services/
│   │   └── page.tsx           # Services page
│   ├── vlogs/
│   │   └── page.tsx           # Vlogs page
│   ├── globals.css            # Global styles & theme
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Home page
├── components/
│   ├── layout/
│   │   ├── Header.tsx         # Navigation header
│   │   └── Footer.tsx         # Footer component
│   ├── Popup.tsx              # Popup component
│   ├── WelcomeScreen.tsx      # Welcome screen overlay
│   └── ui/                    # shadcn/ui components
├── hooks/
│   ├── use-toast.ts           # Toast notifications
│   └── use-mobile.ts          # Mobile detection
├── lib/
│   ├── auth.ts                # Authentication utilities
│   ├── db.ts                  # Prisma client
│   └── utils.ts               # Utility functions
prisma/
└── schema.prisma              # Database schema
```

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new admin
- `POST /api/auth/login` - Login admin
- `GET /api/auth/verify` - Verify token

### Certificates
- `GET /api/certificates` - List all certificates (auth required)
- `POST /api/certificates` - Create certificate (auth required)
- `GET /api/certificates/verify?number=12345` - Verify certificate
- `PUT /api/certificates/[id]` - Update certificate (auth required)
- `DELETE /api/certificates/[id]` - Delete certificate (auth required)
- `POST /api/certificates/bulk-upload` - Bulk upload (auth required)

### Vlogs
- `GET /api/vlogs` - List all vlogs
- `POST /api/vlogs` - Create vlog (auth required)
- `PUT /api/vlogs/[id]` - Update vlog (auth required)
- `DELETE /api/vlogs/[id]` - Delete vlog (auth required)

### Popup
- `GET /api/popup/active` - Get active popup
- `GET /api/popup` - List all popups (auth required)
- `POST /api/popup` - Create popup (auth required)
- `PUT /api/popup/[id]` - Update popup (auth required)
- `DELETE /api/popup/[id]` - Delete popup (auth required)

### Welcome Screen
- `GET /api/welcome-screen/active` - Get active welcome screen
- `GET /api/welcome-screen` - List all (auth required)
- `POST /api/welcome-screen` - Create (auth required)
- `PUT /api/welcome-screen/[id]` - Update (auth required)
- `DELETE /api/welcome-screen/[id]` - Delete (auth required)

### Admin Profile
- `GET /api/admin/profile` - Get profile (auth required)
- `PUT /api/admin/profile` - Update profile (auth required)

## 🎨 Customization

### Colors
Edit `src/app/globals.css` to customize the color scheme:

```css
:root {
  --primary: oklch(0.28 0.06 45);     /* Deep Brown */
  --secondary: oklch(0.96 0.01 45);   /* Cream */
  --accent: oklch(0.85 0.08 75);      /* Soft Gold */
}
```

### Logo
Replace `/public/logo.svg` with your custom logo.

## 📝 Sample Data

See `SEED_DATA.sql` for example API calls to populate the database with sample certificates, vlogs, popups, and welcome screens.

## 🔒 Security

- Passwords are hashed using bcryptjs
- JWT tokens for authentication
- Protected API routes
- SQL injection prevention via Prisma
- XSS prevention via React

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
bun add -g vercel

# Deploy
vercel
```

### Docker
```bash
# Build
docker build -t gemcertify .

# Run
docker run -p 3000:3000 gemcertify
```

## 🤝 Contributing

This is a demonstration project built with best practices for Next.js 16, Prisma, and modern React development.

## 📄 License

MIT License - feel free to use this project for your own gem certification business or as a learning resource.

---

Built with ❤️ using Next.js, Prisma, and Tailwind CSS. Powered by Z.ai 🚀
#   I G C  
 