# Bireena Medico - Pharmacy Management Software

A modern, intuitive, and fully functional pharmacy/medical shop management system built with React and Tailwind CSS.

## 🎯 Features

### Core Modules
- **Dashboard** - Analytics and real-time insights
- **Sales & Billing** - Multiple print formats (Thermal, A4 GST Invoice, Dot Matrix)
- **Product Master** - Medicine inventory with advanced search and filters
- **Batch & Expiry Management** - Automatic alerts and expiry blocking
- **Stock & Inventory** - Real-time stock tracking with low-stock alerts
- **Purchase Management** - PO creation with GST calculation and GRN
- **Rack Management** - Visual rack layout with occupancy tracking
- **Customer & Doctor Management** - Profiles, loyalty points, e-prescription
- **Supplier & Vendor Panel** - Ledger, dues, and payment tracking
- **GST & Accounting Dashboard** - GSTR1/2, day book, cash flow
- **Notifications** - Smart alerts for expiry, stock, payments, and more

### Key Capabilities
✅ Barcode scanning support
✅ Fast search with autocomplete
✅ Role-based permissions ready
✅ Offline-first design
✅ Auto-save functionality
✅ GST auto-calculation
✅ Loyalty points system
✅ Multiple payment methods
✅ Professional invoice printing
✅ Advanced reporting and analytics

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or navigate to project directory**
```bash
cd ph1
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

The application will automatically open at `http://localhost:3000`

## 🏗️ Project Structure

```
ph1/
├── src/
│   ├── components/           # Reusable components
│   │   ├── Layout/          # Sidebar, TopBar
│   │   ├── Button.jsx       # Button component
│   │   ├── Card.jsx         # Card component
│   │   ├── Badge.jsx        # Badge component
│   │   ├── Table.jsx        # Data table
│   │   ├── Modal.jsx        # Modal dialog
│   │   ├── Input.jsx        # Input field
│   │   └── Select.jsx       # Select dropdown
│   ├── pages/               # Feature pages
│   │   ├── Dashboard.jsx
│   │   ├── ProductMaster.jsx
│   │   ├── BatchManagement.jsx
│   │   ├── StockInventory.jsx
│   │   ├── SalesBilling.jsx
│   │   ├── PurchaseManagement.jsx
│   │   ├── RackManagement.jsx
│   │   ├── CustomerDoctor.jsx
│   │   ├── SupplierVendor.jsx
│   │   ├── GSTAccounting.jsx
│   │   └── Notifications.jsx
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── index.html               # HTML template
├── package.json             # Dependencies
├── tailwind.config.js       # Tailwind configuration
├── vite.config.js          # Vite configuration
└── README.md               # This file
```

## 🎨 Design System

### Colors
- **Primary**: Sky Blue (#0ea5e9) - Main actions
- **Secondary**: Emerald Green (#22c55e) - Success states
- **Accent**: Purple (#8b5cf6) - Highlights
- **Background**: Light Slate (#f8fafc)

### Typography
- **Headings**: Inter/Roboto Bold
- **Body**: Inter/Roboto Regular
- **Sizes**: Scalable from 12px to 32px

### Spacing Scale
- xs: 0.5rem, sm: 1rem, md: 1.5rem, lg: 2rem, xl: 3rem, 2xl: 4rem

### Components
- Rounded cards with soft shadows
- Zebra-striped tables
- Status badges with color variants
- Smooth transitions and hover states
- Accessible focus indicators

## 🖥️ Available Scripts

### Development
```bash
npm run dev      # Start dev server with hot reload
```

### Production
```bash
npm run build    # Build for production
npm run preview  # Preview production build
```

## 🌟 Key Features Breakdown

### Dashboard
- Sales analytics with charts
- Stock and expiry alerts
- Quick action buttons
- Pending order tracking
- Real-time notifications

### Sales & Billing
- Fast billing interface
- Multiple print formats
- Barcode scanner integration
- GST auto-calculation
- Return/refund management
- Customer loyalty points
- Payment method selection

### Inventory Management
- Batch-wise stock tracking
- FIFO/LIFO valuation
- Minimum stock alerts
- Damaged/returned stock handling
- Real-time stock value calculation

### Purchase Management
- Supplier management
- Invoice entry with GST
- Goods Receipt Note (GRN)
- Purchase order tracking
- Payment tracking

### Financial Dashboard
- GSTR1/GSTR2 reports
- Day book entries
- Purchase & sales reports
- Cash flow analysis
- GST breakup calculation

## 🔐 Security & Accessibility

- High contrast text for readability
- Keyboard navigation support
- Large click targets (min 44x44px)
- Clear error messages
- Focus indicators on all interactive elements
- Descriptive labels for form fields

## 📱 Device Support

- **Desktop** (Primary - 1920x1080+)
- **Tablet** (iPad, Galaxy Tab - 1024x768+)
- **Responsive** design for smaller screens
- Print-optimized invoices

## 🛠️ Technology Stack

- **Frontend**: React 18.2
- **Styling**: Tailwind CSS 3.3
- **Charts**: Recharts 2.10
- **Icons**: Lucide React 0.263
- **Build Tool**: Vite 5.0
- **Package Manager**: npm

## 📋 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

This is a proprietary project by Bireena Info Tech. For contributions, please contact the development team.

## 📜 License

© 2024 Bireena Info Tech. All rights reserved.

## 📞 Support

For issues, feature requests, or support:
- Contact: support@birreenamedicotech.com
- Email: info@birreenamedicotech.com
- Phone: [Contact Number]

## 🎯 Roadmap

- [ ] Mobile app (React Native)
- [ ] Multi-store support
- [ ] Cloud synchronization
- [ ] Advanced e-prescription system
- [ ] WhatsApp invoice integration
- [ ] AI-powered demand forecasting
- [ ] Integration with online portals

## 📚 Documentation

For detailed documentation on specific modules, features, or API integration, please refer to the inline code comments and component JSDoc blocks.

---

**Version**: 1.0.0  
**Last Updated**: January 2024  
**Developed by**: Bireena Info Tech  
**Branding**: Bireena Medico
