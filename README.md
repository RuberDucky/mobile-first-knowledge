# Mobile-First Knowledge Capture Interface

A responsive, mobile-first knowledge capture interface built for manufacturing technicians. This application provides an intuitive way to create, manage, and search through knowledge entries with CRUD operations and real-time synchronization status.

## 🎥 Project Overview

Watch the complete application demonstration and walkthrough:

[![Project Overview Video](https://img.shields.io/badge/🎥-Watch%20Demo-blue?style=for-the-badge)](https://www.loom.com/share/00899cc67cbe40068c4de61d8864d4a1?sid=4e92e699-7613-46a2-bb4c-018f6a8a2f19)

[**View Application Demo →**](https://www.loom.com/share/00899cc67cbe40068c4de61d8864d4a1?sid=4e92e699-7613-46a2-bb4c-018f6a8a2f19)

## ✨ Features

### Core Functionality

-   **CRUD Operations**: Create, read, update, and delete knowledge entries
-   **Mobile-First Design**: Optimized for mobile devices with responsive desktop support
-   **Real-Time Search**: Instant search through titles, descriptions, and categories
-   **Category Filtering**: Filter entries by predefined categories (Safety, Quality, Maintenance, etc.)
-   **Image Upload**: Attach images to knowledge entries with preview functionality
-   **Offline Indication**: Visual status of online/offline connectivity

### Enhanced UX Features

-   **Quick Actions**: Floating action button with pre-defined entry templates for common scenarios
-   **Connection Status**: Real-time sync status with visual feedback
-   **Touch-Friendly Interface**: Optimized touch targets and gestures for mobile devices
-   **Smooth Animations**: Micro-interactions and loading states for better user experience
-   **Accessibility**: Proper focus management and ARIA labels

## 🚀 Getting Started

### Prerequisites

-   Node.js (v18 or higher)
-   npm or yarn

### Installation

1. **Clone the repository**

    ```bash
    git clone github.com/RuberDucky/mobile-first-knowledge.git
    cd mobile-first-knowledge
    ```

2. **Install dependencies**

    ```bash
    npm install
    ```

3. **Start the development servers**

    Open two terminal windows:

    **Terminal 1 - Start the mock API server:**

    ```bash
    npm run api
    ```

    This starts json-server on `http://localhost:3001`

    **Terminal 2 - Start the development server:**

    ```bash
    npm run dev
    ```

    This starts Vite on `http://localhost:5173`

4. **Open the application**
   Navigate to `http://localhost:5173` in your browser

## 🧪 Testing

### End-to-End Tests with Playwright

The application includes comprehensive E2E tests covering:

-   Knowledge entry creation, editing, and deletion
-   Search and filtering functionality
-   Mobile responsiveness
-   Touch interactions

**Run tests:**

```bash
# Run all tests
npm run test

# Install Playwright browsers (first time only)
npx playwright install
```

## 📱 Mobile-First Approach

### Design Principles

1. **Touch-First**: All interactive elements have minimum 44px touch targets
2. **Thumb-Friendly**: Primary actions are positioned for easy thumb access
3. **Progressive Enhancement**: Core functionality works on mobile, enhanced for desktop
4. **Performance**: Optimized loading and minimal JavaScript for better mobile performance

## 🎨 UI/UX Enhancements

### Quick Actions Feature

The floating action button provides quick access to common entry types:

-   **Safety Incident**: Rapid safety issue reporting
-   **Maintenance Log**: Equipment maintenance documentation
-   **Quality Issue**: Quality concern tracking
-   **Training Note**: Learning and procedure documentation

**Why this improves technician usability:**

1. **Reduced Cognitive Load**: Pre-categorized templates eliminate decision-making
2. **Speed**: One-tap access to common scenarios
3. **Context-Aware**: Templates include appropriate default categories and titles
4. **Mobile-Optimized**: Thumb-accessible floating action button

### Connection Status Indicator

Visual feedback for:

-   Online/offline status
-   Sync status with animation
-   Last sync timestamp

This is crucial for manufacturing environments where connectivity may be intermittent.

## 🛠️ Technology Stack

-   **React 19** with TypeScript
-   **Vite** for build tooling
-   **Tailwind CSS** for styling
-   **shadcn/ui** for component library
-   **Lucide React** for icons
-   **React Hook Form** + **Zod** for form validation
-   **Axios** for HTTP requests
-   **json-server** for mock API
-   **Playwright** for E2E testing
-   **date-fns** for date formatting

## 📋 Available Scripts

-   `npm run dev` - Start development server
-   `npm run api` - Start mock API server
-   `npm run build` - Build for production
-   `npm run preview` - Preview production build
-   `npm run test` - Run Playwright tests
-   `npm run lint` - Run ESLint

## 🔧 API Endpoints

The mock API provides the following endpoints:

-   `GET /knowledge-entries` - Fetch all entries
-   `GET /knowledge-entries/:id` - Fetch single entry
-   `POST /knowledge-entries` - Create new entry
-   `PATCH /knowledge-entries/:id` - Update entry
-   `DELETE /knowledge-entries/:id` - Delete entry

## 🎯 Future Enhancements

-   **Offline Support**: Service worker for offline functionality
-   **Push Notifications**: Real-time updates for critical entries
-   **Voice-to-Text**: Voice input for hands-free operation
-   **Barcode Scanner**: QR/barcode integration for equipment tagging
-   **Analytics**: Usage patterns and popular content tracking

---