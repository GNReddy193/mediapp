# Technology Stack

## Build System

- **Create React App** (react-scripts 5.0.1)
- **Node.js** 16+ required

## Languages & Frameworks

- **React.js** 18.2.0 - UI framework
- **React Router** 6.20.0 - Client-side routing
- **JavaScript (ES6+)** - Primary language

## Key Dependencies

- **tesseract.js** ^5.0.3 - OCR for prescription scanning
- **lucide-react** ^0.294.0 - Icon library
- **Web Speech API** - Voice notifications (browser native)
- **Web Notifications API** - Push notifications (browser native)

## Common Commands

### Development
```bash
npm install          # Install dependencies
npm start            # Start dev server (http://localhost:3000)
```

### Testing
```bash
npm test            # Run tests in watch mode
```

### Building
```bash
npm run build       # Create production build in /build folder
```

## Browser APIs Used

- **Notification API**: Medicine reminders
- **Web Speech API**: Voice notifications
- **FileReader API**: Image upload handling
- **LocalStorage**: Data persistence

## Development Environment

- IDE: Visual Studio Code with Kiro AI assistant
- Platform: Windows (win32)
- Browser: Chrome/Edge recommended for full API support

## Notes

- Notifications require HTTPS in production
- Speech synthesis works best in Chrome/Edge
- OCR processing happens client-side (no backend needed initially)
