# Quick Start Guide

## 🚀 Running the Platform

### 1. Install Dependencies
```bash
cd drone-pilot-platform
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The platform will be available at **http://localhost:3000**

### 3. Build for Production
```bash
npm run build
npm start
```

## 📍 Navigation Guide

### Main Pages

| Page | URL | Description |
|------|-----|-------------|
| **Home** | `/` | Landing page with platform overview |
| **Login** | `/login` | User authentication |
| **Dashboard** | `/dashboard` | Administrator control panel |
| **Flight Requests** | `/flight-requests` | Mission management with chat |
| **Register (Pilot)** | `/register/pilot` | Drone pilot registration |
| **Register (Civil Defense)** | `/register/civil-defense` | Civil defense registration |

## 🎭 Demo Features

### Dashboard Features
1. **User Management Tab**
   - View all drone pilots
   - Filter by status
   - Show/Hide/Delete actions
   - View detailed profiles

2. **Civil Defense Tab**
   - Organization listings
   - Request tracking
   - Status management

3. **Equipment Tab**
   - Drone inventory
   - Capability listings
   - Verification status

4. **Flight Requests Tab**
   - Mission overview
   - Urgency indicators
   - Status tracking
   - Complete/Delete actions

### Flight Request Features
1. **Request Details**
   - Full mission information
   - Location and urgency
   - Required capabilities
   - Assigned pilot info

2. **Chat System**
   - Real-time messaging interface
   - User identification
   - Timestamps
   - Message history

3. **Evaluation**
   - 5-star rating system
   - Feedback comments
   - Mission completion workflow

## 🎨 Theme Customization

### Color Scheme
The platform uses a military-themed dark palette:

- **Primary**: Amber (#F59E0B) - Actions and highlights
- **Success**: Green (#10B981) - Verified/completed states
- **Info**: Blue (#3B82F6) - Information and navigation
- **Warning**: Orange (#F97316) - High urgency
- **Danger**: Red (#EF4444) - Critical urgency
- **Background**: Black/Dark Gray - Military aesthetic

### Modifying Backgrounds

Edit `app/globals.css`:

```css
.military-bg {
  background-image:
    linear-gradient(to bottom, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.85)),
    url('YOUR_IMAGE_URL');
}
```

## 🔧 Development Tips

### Adding New Pages
```bash
mkdir app/your-page
touch app/your-page/page.tsx
```

### Adding UI Components
```bash
npx shadcn@latest add [component-name]
```

Available components:
- button, card, input, label, select, textarea
- table, dropdown-menu, avatar, badge
- dialog, tabs, form, checkbox, radio-group

### Using Mock Data
Import from `lib/data/mock-data.ts`:
```typescript
import { mockDronePilots, mockFlightRequests } from '@/lib/data/mock-data';
```

## 📦 Project Structure

```
drone-pilot-platform/
├── app/                    # Next.js app directory
│   ├── dashboard/         # Admin pages
│   ├── flight-requests/   # Mission pages
│   ├── login/            # Auth pages
│   └── page.tsx          # Homepage
├── components/            # React components
│   ├── layout/           # Header, Footer
│   └── ui/              # Shadcn components
├── lib/                  # Utilities
│   ├── data/            # Mock data
│   └── utils.ts         # Helper functions
├── types/               # TypeScript types
└── public/             # Static assets
```

## 🎯 Key Features to Explore

### 1. Homepage
- Military-themed hero section
- Platform statistics
- Feature cards
- Call-to-action sections

### 2. Dashboard
- Statistics overview with 6 key metrics
- Tabbed interface for different management areas
- Data tables with action menus
- Status badges and filtering

### 3. Flight Requests
- Request list with urgency indicators
- Detailed request view
- Integrated chat system
- Evaluation dialog

### 4. Login Page
- Clean authentication form
- Password visibility toggle
- Registration links
- Glass morphism design

## 🔐 Mock Users

For testing purposes, the platform includes mock data:

### Drone Pilots
- João Silva (São Paulo)
- Maria Santos (Rio de Janeiro)

### Civil Defense
- Carlos Oliveira (Campinas - Defesa Civil)

### Flight Requests
- Emergency Flood Assessment (Critical - In Progress)
- Forest Fire Monitoring (High - Pending)

## 🌐 External Resources

### Images Used
All background images are from Unsplash:
- Military backgrounds
- Drone photography
- Emergency response scenes

### Icons
Lucide React icon library provides:
- Shield, Plane (brand icons)
- User management icons
- Action icons (Edit, Delete, View)
- Status icons (Check, Alert, Clock)

## 📱 Responsive Design

The platform is fully responsive:
- **Mobile**: < 768px (stacked layouts)
- **Tablet**: 768px - 1024px (2-column grids)
- **Desktop**: > 1024px (full multi-column layouts)

## 🛠️ Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
# Or use different port
npm run dev -- -p 3001
```

### Build Errors
```bash
# Clear cache and reinstall
rm -rf .next node_modules package-lock.json
npm install
npm run dev
```

### TypeScript Errors
```bash
# Generate types
npm run build
# Check types
npx tsc --noEmit
```

## 📚 Next Steps

### For Development
1. Set up backend API (Express, FastAPI, etc.)
2. Configure database (PostgreSQL, MongoDB)
3. Implement authentication (NextAuth.js)
4. Add real-time features (Socket.io, Pusher)
5. Set up email service (SendGrid, AWS SES)

### For Deployment
1. Configure environment variables
2. Set up production database
3. Deploy to Vercel, Netlify, or AWS
4. Set up CI/CD pipeline
5. Configure domain and SSL

## 💡 Tips

- **Use TypeScript** for type safety
- **Test responsiveness** on multiple devices
- **Optimize images** before adding to public folder
- **Use Shadcn components** for consistency
- **Follow Next.js conventions** for routing
- **Keep components small** and focused
- **Use mock data** during development

---

**Need Help?** Check README.md or FEATURES.md for detailed documentation.
