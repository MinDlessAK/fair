# FAIR - Digital Complaint Portal Setup Guide

## Project Overview

FAIR is a modern, responsive complaint management portal built with Next.js 16, React, and Tailwind CSS. It allows users to report complaints about corporate practices, consumer issues, influencers, and digital concerns, with real-time status tracking and admin management capabilities.

## Features Implemented

### User Features
- **Home Page**: Hero section, statistics, category cards, and feature highlights
- **Authentication**: User registration and login with mock authentication
- **Complaint Submission**: Multi-step form with category selection, severity rating, and report type options
- **User Dashboard**: View submitted complaints with status tracking, timeline visualization, and detailed information
- **Category Selection**: Browse and select complaint categories with detailed descriptions

### Admin Features
- **Admin Dashboard**: View all complaints with filters and status management
- **Complaint Management**: Update complaint status from pending → under review → resolved
- **Analytics**: Statistics cards showing complaint distribution and resolution rates
- **Detailed Views**: Expand complaints to see full details and manage status

### Technical Implementation
- **Authentication**: Context API-based mock authentication with localStorage persistence
- **Data Management**: Context API for complaints management with localStorage backend
- **UI Components**: shadcn/ui components with Tailwind CSS styling
- **Design System**: Professional blue/white/red color scheme for trust and authority

## Demo Credentials

Use these credentials to test the application:

### Regular User
- **Email**: user@fair.com
- **Password**: password

### Admin User (has access to admin dashboard)
- **Email**: admin@fair.com
- **Password**: password

## Project Structure

```
/app
  /auth
    /login/page.tsx          # Login page
    /signup/page.tsx         # Signup page
  /admin/page.tsx            # Admin dashboard (role-protected)
  /categories/page.tsx       # Category selection page
  /complaints/page.tsx       # User dashboard with complaint list
  /report/page.tsx           # Complaint submission form
  page.tsx                   # Home page
  layout.tsx                 # Root layout with providers
  globals.css                # Global styles and design tokens

/components
  /navbar.tsx                # Navigation with user menu
  /footer.tsx                # Footer with links
  /ui                        # shadcn/ui components

/contexts
  /AuthContext.tsx           # Authentication state management
  /ComplaintsContext.tsx     # Complaints data management

/hooks
  (custom hooks directory)

/lib
  /utils.ts                  # Utility functions
```

## Pages & Routes

| Route | Description | Authentication |
|-------|-------------|-----------------|
| `/` | Home page with hero and features | Public |
| `/auth/login` | Login page | Public |
| `/auth/signup` | Signup page | Public |
| `/categories` | Category selection | Authenticated |
| `/report?category=TYPE` | Complaint submission form | Authenticated |
| `/complaints` | User dashboard | Authenticated |
| `/admin` | Admin panel | Admin only |

## Key Components

### AuthContext
Handles user authentication state:
- `login(email, password)`: Authenticate user
- `signup(name, email, phone, password)`: Create new account
- `logout()`: Clear authentication
- `user`: Current authenticated user object

### ComplaintsContext
Manages complaint data:
- `addComplaint(complaint)`: Submit new complaint
- `updateComplaint(id, updates)`: Update complaint status
- `getComplaintById(id)`: Retrieve specific complaint
- `getUserComplaints(userId)`: Get user's complaints
- `deleteComplaint(id)`: Delete complaint

## Color System

The app uses a professional, trust-focused color palette:
- **Primary**: Blue (oklch 0.35 0.15 262°) - Trust, authority
- **Accent**: Red (oklch 0.55 0.2 27°) - Alerts, importance
- **Background**: Off-white - Clean, professional
- **Text**: Dark gray/black for readability

## Data Models

### User
```typescript
interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'user' | 'admin';
}
```

### Complaint
```typescript
interface Complaint {
  id: string;
  userId: string;
  category: 'corporate' | 'consumer' | 'influencer' | 'digital';
  title: string;
  description: string;
  targetBrand: string;
  rating: number; // 1-5
  attachments: string[];
  location?: string;
  status: 'pending' | 'under_review' | 'resolved';
  reportTypes: ('support' | 'police' | 'brand')[];
  createdAt: Date;
  updatedAt: Date;
}
```

## Future Enhancements

### Backend Integration
- Replace mock authentication with real auth provider (Auth.js, Supabase, etc.)
- Implement real database (PostgreSQL, MongoDB, etc.)
- Add API routes for complaint management

### Features
- Email notifications for status updates
- File/image uploads for evidence
- Advanced filtering and search
- Complaint categories with AI classification
- Real location services with police station suggestions
- Export reports to CSV/PDF
- Multi-language support
- Dark mode theme

### Admin Features
- Bulk actions on complaints
- User management
- Analytics charts and graphs
- Role-based access control
- Audit logs

## Responsive Design

The application is built mobile-first and fully responsive:
- Mobile: 360px - single column layouts
- Tablet: 768px - 2-column grids
- Desktop: 1024px+ - full multi-column layouts
- Flexbox-based layouts for flexibility
- Touch-friendly button sizes

## Accessibility

- Semantic HTML elements
- ARIA labels on interactive components
- Keyboard navigation support
- Color contrast compliant
- Screen reader friendly

## Running the Project

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Run development server:
   ```bash
   pnpm dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Notes

- Data is stored in localStorage (browser storage) for the demo
- In production, integrate with a real backend/database
- Mock authentication allows any password ≥ 6 characters
- Admin access requires using admin@fair.com email
- All complaint data is lost on browser cache clear

## Support

For issues or questions, check the FAQ on the footer or contact support links.
