# Employee Leave Management System - Frontend

A modern, responsive Next.js frontend application for the Employee Leave Management System, featuring beautiful UI components and seamless integration with the NestJS backend API.

## 🚀 Features

- **Modern UI**: Beautiful, responsive design with Tailwind CSS
- **Authentication**: Secure login/logout with JWT token management
- **Employee Management**: Complete CRUD operations for employee data
- **Leave Management**: Create, view, edit, and delete leave requests
- **Admin Management**: Manage admin accounts and profiles
- **Real-time Updates**: Instant feedback with toast notifications
- **Form Validation**: Comprehensive client-side validation
- **Mobile Responsive**: Works perfectly on all device sizes

## 🛠️ Technologies Used

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **React Hook Form**: Efficient form handling
- **Axios**: HTTP client for API communication
- **React Hot Toast**: Beautiful toast notifications
- **Lucide React**: Modern icon library

## 📋 Prerequisites

- Node.js (v16 or higher)
- Running NestJS API server (port 3001)
- Admin account created in the backend

## 🛠️ Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Create environment file:**
```bash
# Create .env.local file with the following content:
NEXT_PUBLIC_API_URL=http://localhost:3001
```

3. **Start the development server:**
```bash
npm run dev
```

4. **Open your browser:**
Visit [http://localhost:3000](http://localhost:3000) to see the application.

## 📱 Pages & Features

### 🔐 Authentication Pages
- **Login Page** (`/login`): Secure admin login with form validation
- **Register Page** (`/register`): Create new admin accounts

### 📊 Management Pages
- **Employees** (`/employees`): 
  - View all employees with leave records
  - Add new employees
  - Edit employee information
  - Delete employees
  - Responsive employee cards with contact info

- **Leave Requests** (`/leaves`):
  - View all leave requests with employee details
  - Create new leave requests
  - Edit existing requests
  - Delete leave requests
  - Business rule validation (12 days/year, 1 per month)

- **Admins** (`/admins`):
  - View all admin accounts
  - Edit admin profiles
  - Update passwords
  - Delete admin accounts

### 🎨 UI Components
- **Navigation**: Responsive sidebar with mobile menu
- **Protected Routes**: Automatic authentication checks
- **Modals**: Beautiful modal dialogs for forms
- **Toast Notifications**: Real-time feedback for all actions
- **Loading States**: Smooth loading indicators
- **Form Validation**: Client-side validation with error messages

## 🔧 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── login/             # Login page
│   ├── register/          # Registration page
│   ├── employees/         # Employee management
│   ├── leaves/            # Leave request management
│   ├── admins/            # Admin management
│   ├── layout.tsx         # Root layout with providers
│   └── page.tsx           # Home page (redirects)
├── components/            # Reusable UI components
│   ├── Navigation.tsx      # Main navigation
│   └── ProtectedRoute.tsx # Route protection
├── contexts/              # React contexts
│   └── AuthContext.tsx    # Authentication state
└── lib/                   # Utilities and API
    └── api.ts             # API service layer
```

## 🌐 API Integration

The frontend communicates with the NestJS backend through a comprehensive API service layer:

- **Authentication**: JWT token management
- **Employee API**: Full CRUD operations
- **Leave API**: Leave request management with business rules
- **Admin API**: Admin account management
- **Error Handling**: Comprehensive error handling with user feedback

## 🎨 Design Features

- **Modern Design**: Clean, professional interface
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Color Scheme**: Blue primary with gray accents
- **Typography**: Clean, readable fonts
- **Icons**: Consistent Lucide React icons
- **Animations**: Smooth transitions and loading states

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Protected Routes**: Automatic redirect to login for unauthorized access
- **Token Storage**: Secure localStorage token management
- **Form Validation**: Client-side validation for all forms
- **Error Handling**: Secure error messages without sensitive data

## 📱 Mobile Responsiveness

- **Mobile Menu**: Collapsible navigation for mobile devices
- **Responsive Cards**: Employee and leave cards adapt to screen size
- **Touch-Friendly**: Large touch targets for mobile interaction
- **Flexible Layouts**: Grid layouts that adapt to screen width

## 🚀 Deployment

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm start
```

### Environment Variables
Make sure to set the correct API URL in your environment:
```bash
NEXT_PUBLIC_API_URL=https://your-api-domain.com
```

## 🧪 Testing

```bash
# Run linting
npm run lint

# Build for production
npm run build
```

## 📝 Usage Guide

### Getting Started
1. **Start the API server** (NestJS backend on port 3001)
2. **Start the frontend** (`npm run dev`)
3. **Create an admin account** using the register page
4. **Login** with your admin credentials
5. **Start managing** employees and leave requests!

### Key Features
- **Employee Management**: Add employees with full contact information
- **Leave Requests**: Create leave requests with automatic business rule validation
- **Real-time Updates**: All changes are immediately reflected in the UI
- **Responsive Design**: Use on any device with the same great experience

## 🔧 Customization

### Styling
- Modify `tailwind.config.js` for custom colors and spacing
- Update component styles in individual files
- Customize the color scheme by changing Tailwind classes

### API Integration
- Modify `src/lib/api.ts` for different API endpoints
- Update types in the same file for different data structures
- Add new API methods as needed

## 📄 License

MIT License - see LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support and questions, please refer to the main project documentation or create an issue in the repository.
