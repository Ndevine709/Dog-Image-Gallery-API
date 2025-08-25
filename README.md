# 🐕 Dog Image Gallery API

A beautiful and interactive React web application that allows users to browse and display random dog images by breed using the Dog CEO API.

## ✨ Features

- **Breed Selection**: Choose from a comprehensive list of dog breeds
- **Customizable Image Count**: Select how many images to display (1-100)
- **Responsive Design**: Mobile-friendly interface with beautiful animations
- **Real-time API Integration**: Fetches live data from the Dog CEO API
- **Interactive UI**: Hover effects and smooth animations
- **Modern React Architecture**: Built with React 18, hooks, and functional components

## 🚀 Live Demo

Visit the application to see it in action!

## 🛠️ Technologies Used

- **Frontend**: React 18.3.1
- **Build Tool**: Vite 5.4.10
- **Styling**: CSS3 with custom animations
- **Icons**: React Icons (PiDogFill)
- **API**: Dog CEO API (https://dog.ceo/api/)
- **Development**: ESLint, modern JavaScript (ES6+)

## 📁 Project Structure

```
src/
├── components/
│   ├── BreedSelector.jsx    # Form component for breed and image count selection
│   └── ImageGallery.jsx     # Component to display the selected dog images
├── App.jsx                  # Main application component
├── App.css                  # Main stylesheet with animations
├── main.jsx                 # Application entry point
└── index.css                # Global styles
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/Ndevine709/Dog-Image-Gallery-API.git
   cd Dog-Image-Gallery-API
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application

## 🎯 How It Works

### Core Functionality

1. **Breed Fetching**: On component mount, the app fetches all available dog breeds from the Dog CEO API
2. **User Selection**: Users select a breed and specify how many images they want to see
3. **Image Retrieval**: The app makes an API call to fetch random images of the selected breed
4. **Dynamic Display**: Images are displayed in a responsive grid layout with hover animations

### API Integration

The application integrates with the [Dog CEO API](https://dog.ceo/api/):

- **Breeds List**: `GET https://dog.ceo/api/breeds/list/all`
- **Random Images**: `GET https://dog.ceo/api/breed/{breed}/images/random/{count}`

### State Management

- Uses React hooks (`useState`, `useEffect`) for state management
- Real-time updates when breed or image count changes
- Automatic re-fetching when parameters are modified

## 🎨 UI/UX Features

- **Responsive Design**: Adapts to different screen sizes
- **Custom Animations**: 
  - Hover effects on images with shake animation
  - Smooth transitions and scaling effects
- **Visual Appeal**: 
  - Custom background image
  - Modern typography (Poppins font)
  - Consistent color scheme with yellow-green accents
- **Interactive Elements**: 
  - Hover effects on buttons and images
  - Form validation and user feedback

## 📱 Responsive Design

The application is fully responsive and includes:
- Mobile-first approach
- Flexible layouts that adapt to different screen sizes
- Touch-friendly interface elements
- Optimized spacing and typography for mobile devices

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint for code quality
- `npm run preview` - Preview production build

## 🔍 Code Quality

- **ESLint Configuration**: Modern ESLint setup with React-specific rules
- **Component Architecture**: Modular, reusable components
- **Clean Code**: Well-commented and organized code structure
- **Best Practices**: Follows React best practices and modern JavaScript conventions

## 🌟 Key Components

### BreedSelector
- Fetches and displays all available dog breeds
- Handles form submission for breed and image count selection
- Responsive form layout with proper validation

### ImageGallery
- Displays selected dog images in a grid layout
- Responsive image sizing with consistent aspect ratios
- Hover animations for enhanced user interaction

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Noah Devine** - SD12 Student
- **Project**: QAP 3 - Dog Image Gallery
- **Due Date**: November 30th, 2024
