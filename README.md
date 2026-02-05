# 🍔 FoodPanda Clone - Full Stack Food Delivery Application

A modern, full-stack food delivery platform built with React, TypeScript, Node.js, and SQLite. This application delivers a seamless ordering experience connecting hungry customers with their favorite local restaurants through an intuitive, responsive interface.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=nodedotjs)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-06B6D4?style=flat-square&logo=tailwindcss)
![SQLite](https://img.shields.io/badge/SQLite-5.1-003B57?style=flat-square&logo=sqlite)
![Vite](https://img.shields.io/badge/Vite-7.2-646CFF?style=flat-square&logo=vite)

## ✨ Features

- 🔐 **Secure Authentication** - JWT-based user authentication with bcryptjs password hashing
- 🍽️ **Restaurant Discovery** - Browse and search local restaurants with rich listings
- 🛒 **Smart Cart Management** - Persistent shopping cart with real-time updates
- 📱 **Responsive Design** - Mobile-first approach with Tailwind CSS and shadcn/ui
- ⚡ **Fast Performance** - Optimized with Vite and TanStack Query caching
- 🎨 **Modern UI/UX** - Accessible components using Radix UI primitives
- 📊 **Order Tracking** - Real-time order status and history management
- 🗄️ **SQLite Database** - Lightweight, zero-configuration database setup

## 🛠️ Tech Stack

### Frontend
- **React 19** - Latest concurrent features and hooks
- **TypeScript** - Type-safe development with strict configuration
- **Tailwind CSS** - Utility-first styling framework
- **shadcn/ui** - Comprehensive component library (50+ components)
- **TanStack Query** - Server state management with intelligent caching
- **Zustand** - Lightweight client state management
- **React Router v7** - Declarative routing with data APIs
- **React Hook Form + Zod** - Type-safe form validation
- **Recharts** - Data visualization for analytics

### Backend
- **Express.js** - Fast, unopinionated web framework
- **SQLite3** - Embedded relational database
- **JWT** - JSON Web Token authentication
- **bcryptjs** - Secure password hashing
- **CORS** - Cross-origin resource sharing enabled

### Development Tools
- **Vite** - Next-generation frontend tooling
- **ESLint + TypeScript ESLint** - Code quality and type checking
- **Concurrently** - Run frontend and backend simultaneously
- **Kimi Plugin** - React component inspection

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/foodpanda-clone.git
cd foodpanda-clone

# Install dependencies
npm install

# Seed the database with sample data
npm run seed

# Start development servers (frontend + backend)
npm run dev
The application will be available at:
Frontend: http://localhost:5173
Backend API: http://localhost:3000
📜 Available Scripts
Table
Copy
Command	Description
npm run dev	Start both frontend and backend concurrently
npm run server	Start backend server only
npm run build	Build frontend for production
npm run preview	Preview production build
npm run lint	Run ESLint
npm run seed	Seed database with initial data
📁 Project Structure
Copy
foodpanda-clone/
├── backend/              # Express.js API server
│   ├── server.mjs       # Main server entry
│   └── seed.js          # Database seeder
├── src/                 # Frontend React application
│   ├── components/      # React components
│   ├── hooks/           # Custom React hooks
│   ├── lib/             # Utility functions
│   ├── pages/           # Route pages
│   └── App.tsx          # Main application
├── components.json      # shadcn/ui configuration
├── vite.config.ts       # Vite configuration
├── tsconfig.app.json    # TypeScript app config
├── tsconfig.node.json   # TypeScript node config
└── package.json         # Dependencies and scripts
🔧 Configuration
Environment Variables
Create a .env file in the root directory:
env
Copy
# Backend
PORT=3000
JWT_SECRET=your-secret-key
NODE_ENV=development

# Frontend
VITE_API_URL=http://localhost:3000
Database
The application uses SQLite with automatic schema creation. The database file is created automatically on first run.
🎨 UI Components
This project uses shadcn/ui components including:
Accordion, Alert Dialog, Aspect Ratio
Avatar, Badge, Breadcrumb
Button, Calendar, Card, Carousel
Checkbox, Collapsible, Combobox
Command, Context Menu, Data Table
Dialog, Dropdown Menu, Form
Hover Card, Input, Input OTP
Label, Menubar, Navigation Menu
Popover, Progress, Radio Group
Resizable, Scroll Area, Select
Separator, Sheet, Skeleton
Slider, Sonner, Switch, Table
Tabs, Textarea, Toast, Toggle
Toggle Group, Tooltip
📝 API Endpoints
Authentication
POST /api/auth/register - User registration
POST /api/auth/login - User login
GET /api/auth/me - Get current user
Restaurants
GET /api/restaurants - List all restaurants
GET /api/restaurants/:id - Get restaurant details
GET /api/restaurants/:id/menu - Get restaurant menu
Orders
POST /api/orders - Create new order
GET /api/orders - Get user orders
GET /api/orders/:id - Get order details
🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.
Fork the repository
Create your feature branch (git checkout -b feature/AmazingFeature)
Commit your changes (git commit -m 'Add some AmazingFeature')
Push to the branch (git push origin feature/AmazingFeature)
Open a Pull Request
📄 License
This project is licensed under the MIT License - see the LICENSE file for details.
🙏 Acknowledgments
shadcn/ui for the beautiful component library
Radix UI for accessible primitives
TanStack for excellent data management tools
Vite for blazing fast development experience
