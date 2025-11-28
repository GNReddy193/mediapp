# Project Structure

## Directory Organization

```
.
├── public/             # Static files
│   └── index.html      # HTML template
├── src/
│   ├── pages/          # React page components (5 main screens)
│   │   ├── Home.js                 # Dashboard
│   │   ├── ScanPrescription.js     # OCR scanning
│   │   ├── MedicinesList.js        # Medicine CRUD
│   │   ├── ReminderSetup.js        # Reminder management
│   │   └── CaregiverDashboard.js   # Monitoring
│   ├── utils/          # Utility functions
│   │   ├── ocrService.js           # OCR/text extraction
│   │   └── reminderService.js      # Notifications
│   ├── App.js          # Main app with routing
│   ├── App.css         # Global styles
│   ├── index.js        # Entry point
│   └── index.css       # Base styles
├── .kiro/              # Kiro AI configuration
├── .vscode/            # VS Code settings
├── package.json        # Dependencies
└── README.md           # Documentation
```

## Conventions

### Component Structure
- One component per file
- Functional components with hooks
- Props passed from App.js (state management)

### Styling
- CSS-in-JS for component-specific styles
- Global styles in App.css
- Elderly-friendly: large text (18px+), high contrast, 60px+ buttons

### State Management
- React useState/useEffect hooks
- LocalStorage for persistence
- Props drilling (can upgrade to Context API if needed)

### Naming
- PascalCase for components: `MedicinesList.js`
- camelCase for functions: `handleAddMedicine`
- kebab-case for CSS classes: `btn-primary`

## File Organization

- **Pages**: Full-screen views with routing
- **Utils**: Reusable service functions
- **No separate components folder yet**: Keep it simple initially
