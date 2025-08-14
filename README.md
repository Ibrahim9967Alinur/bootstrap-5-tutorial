# Rent Wise Application

A modern, responsive rental property management application built with React and Tailwind CSS.

## Features

- **User Authentication**: Login and registration system
- **Dashboard**: Overview of properties with statistics and quick actions
- **Property Management**: Add, edit, and view property listings
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Modern UI**: Clean, intuitive interface with smooth animations

## Components

- **App.jsx**: Main application component with routing
- **Login.jsx**: User authentication form
- **Register.jsx**: User registration form
- **Dashboard.jsx**: Main dashboard with property overview
- **PropertyForm.jsx**: Property creation and editing form
- **Navbar.jsx**: Navigation component

## Tech Stack

- **Frontend**: React 18
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Build Tool**: Vite
- **Package Manager**: npm

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd rent-wise-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Project Structure

```
rent-wise-app/
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx
│   │   ├── Login.jsx
│   │   ├── Navbar.jsx
│   │   ├── PropertyForm.jsx
│   │   └── Register.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md
```

## Features Overview

### Authentication
- User registration with validation
- Secure login system
- Protected routes
- User session management

### Dashboard
- Property statistics overview
- Quick action buttons
- Recent properties display
- Responsive grid layout

### Property Management
- Comprehensive property form
- Image upload support (placeholder)
- Amenities selection
- Contact information
- Pricing and terms

### UI/UX
- Modern, clean design
- Responsive layout
- Smooth transitions
- Loading states
- Error handling
- Form validation

## Customization

### Colors
The application uses a custom color palette defined in `tailwind.config.js`:
- Primary colors: Blue variants
- Secondary colors: Gray variants
- Custom component classes in `src/index.css`

### Styling
- Custom component classes for buttons, inputs, and cards
- Responsive breakpoints
- Consistent spacing and typography

## Future Enhancements

- Backend API integration
- Real-time notifications
- Advanced search and filtering
- Payment processing
- Tenant management
- Maintenance requests
- Financial reporting
- Mobile app

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.
