# Volunteer Drone Pilots Platform - Version 2.0

A modern, military-themed web platform connecting volunteer drone pilots with civil defense operations for emergency response and public safety missions.

## 🚁 Overview

The Volunteer Drone Pilots Platform is a comprehensive web application built to facilitate coordination between certified drone operators and civil defense organizations during emergency situations, disaster response, and public safety operations.

### Key Features

- **User Management System** - Three user roles: Administrators, Drone Pilots, and Civil Defense
- **Flight Request Coordination** - Real-time mission request and assignment system
- **Integrated Communication** - Built-in chat functionality for mission coordination
- **Equipment Management** - Comprehensive drone and equipment registration and verification
- **Evaluation System** - Post-mission rating and feedback mechanism
- **Admin Dashboard** - Complete oversight and management capabilities
- **Military-Themed UI** - Professional, clean design with real military/drone imagery

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **UI Components**: Shadcn/ui
- **Icons**: Lucide React
- **State Management**: React Hooks

## 📋 Platform Capabilities

### Administrator Features
- View and manage all users (Drone Pilots & Civil Defense)
- Equipment verification and approval
- Flight request oversight and reporting
- User status management (hidden, pending, verified)
- Activity logs with IP tracking and timestamps
- Consolidated analytics and reporting
- Action buttons: Show, Hide, Delete, Complete

### Drone Pilot Features
- Profile creation with avatar upload
- Equipment registration and management
- Flight request acceptance
- Real-time mission chat
- Post-mission evaluation submission
- Activity history tracking
- Certification management

### Civil Defense Features
- Emergency flight request submission
- Pilot assignment coordination
- Real-time communication
- Mission tracking and evaluation
- Request prioritization (low, medium, high, critical)
- Historical request viewing

## 🎨 Design Philosophy

The platform features a military-themed aesthetic with:
- **Dark military backgrounds** using real tactical imagery
- **Hero sections** with professional drone photography
- **Glass morphism effects** for modern UI elements
- **Military color palette** - Amber, Green, Blue accents on dark backgrounds
- **Tactical patterns** and overlays
- **Clean, professional typography**

## 📁 Project Structure

```
drone-pilot-platform/
├── app/
│   ├── dashboard/          # Admin dashboard
│   ├── flight-requests/    # Mission management with chat
│   ├── login/              # Authentication page
│   ├── register/           # User registration routes
│   ├── layout.tsx          # Root layout with Header/Footer
│   ├── page.tsx            # Landing page
│   └── globals.css         # Global styles & themes
├── components/
│   ├── layout/             # Header, Footer components
│   └── ui/                 # Shadcn/ui components
├── lib/
│   ├── data/               # Mock data
│   └── utils.ts            # Utility functions
├── types/
│   └── index.ts            # TypeScript definitions
└── public/
    └── images/             # Static assets
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd drone-pilot-platform
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎯 Core Features Implementation

### 1. User Registration & Verification
- Multi-step registration forms with validation
- Avatar upload with format/size validation
- Password requirements: 6+ characters, 1 uppercase, 1 number
- Admin verification workflow
- Welcome email notifications
- Return/Back buttons on all forms

### 2. Flight Request System
- Dynamic form with dropdown lists and "Other" option
- Multi-select capabilities for various fields
- State and observation fields
- Location-based matching
- Urgency prioritization
- Automated email notifications

### 3. Internal Chat System
- Real-time messaging within flight requests
- User-to-admin communication
- Message read status tracking
- Timestamp display
- Notification system

### 4. Evaluation System
- 5-star rating system
- Comment fields for detailed feedback
- Dual evaluation (Pilot & Civil Defense)
- Triggered on mission completion
- Detailed reporting for administrators

### 5. Administrative Tools
- Comprehensive user lists with filters
- Status-based filtering (verified, pending, hidden)
- Bulk actions (show, hide, delete)
- Activity logs with IP and timestamp
- Consolidated reporting with graphs and trends
- Equipment management interface

## 🔐 User Roles

### Administrator
- Full platform access
- User verification and management
- System configuration
- Analytics and reporting
- Activity monitoring

### Drone Pilot
- Profile management
- Equipment registration
- Mission acceptance
- Flight execution
- Post-mission evaluation

### Civil Defense
- Emergency request creation
- Pilot coordination
- Mission monitoring
- Post-mission evaluation
- Request tracking

## 📊 Data Models

Key TypeScript interfaces include:
- `User` - Base user with role, status, contact info
- `DronePilot` - Extended user with equipment and certifications
- `CivilDefense` - Extended user with organization details
- `Equipment` - Drone specifications and capabilities
- `FlightRequest` - Mission details, location, status
- `ChatMessage` - Internal communication
- `Evaluation` - Post-mission ratings and feedback
- `AdminLog` - System activity tracking

## 🎨 Military Background Images

The platform uses real, professional images from Unsplash:
- **Main Background**: Military camouflage patterns
- **Hero Section**: Professional drone photography
- **Login Page**: Tactical drone operations
- **CTA Section**: Emergency response imagery

All images are optimized and served via Unsplash CDN.

## 🔄 Future Enhancements

- Real-time GPS tracking
- Weather integration
- Mobile app (React Native)
- Advanced analytics dashboard
- Multi-language support
- File upload for mission documentation
- Integration with ANAC (Brazilian aviation authority)
- SMS notifications
- Video chat capability

## 📝 Version 2.0 Improvements

This version includes all requirements from the specification document:
- ✅ Administrator profile with full management capabilities
- ✅ Enhanced user registration with verification workflow
- ✅ Avatar upload functionality
- ✅ Password validation
- ✅ Activity history for all user types
- ✅ Dropdown migration with "Other" option
- ✅ Multi-select field support
- ✅ Internal chat system
- ✅ Automated email notifications
- ✅ Post-completion evaluation questionnaire
- ✅ Admin logs with IP tracking
- ✅ Consolidated reporting system

## 🤝 Contributing

This is a prototype/demonstration platform. For production deployment, implement:
- Backend API (Node.js/Express, Python/FastAPI, or similar)
- Database (PostgreSQL, MongoDB)
- Authentication system (NextAuth.js, Auth0)
- Email service integration
- File storage (S3, Cloudinary)
- Real-time communication (Socket.io, Pusher)

## 📄 License

This project is built as a demonstration of the Volunteer Drone Pilots Platform Version 2.0 specification.

## 👨‍💻 Technical Notes

- All forms include proper validation
- Mobile-responsive design
- Accessibility considerations (ARIA labels, keyboard navigation)
- Performance optimized with Next.js 14 features
- SEO-friendly with proper meta tags
- Dark theme optimized for military aesthetic

---

**Built with Next.js 14, TypeScript, TailwindCSS, and Shadcn/ui**

For questions or support, please refer to the documentation or contact the development team.
