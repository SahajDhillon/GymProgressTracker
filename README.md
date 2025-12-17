# Gym Progress Tracker - Body Measurement Tool

A beautiful, interactive web application for tracking your monthly body measurements and calculating gym progress.

## Features

- 👥 **Multi-user support**: Each user has their own private measurements stored in the browser
- 📊 **Monthly Body Measurements**: Track weight, chest, waist, hips, arms, thighs, calves, neck, and shoulders
- 📈 **Progress Visualization**: Interactive charts showing your progress over time
- 📉 **Progress Comparison**: See changes compared to previous measurements with trend indicators
- 💾 **Local Storage**: All data is saved locally in your browser
- 🎨 **Modern UI**: Beautiful, responsive design with smooth animations
- ✏️ **Edit & Delete**: Easily manage your measurement history

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

1. **Add a Measurement**: Click the "Add Measurement" button and fill in your body measurements for the current date
2. **View Overview**: See your latest measurements with progress indicators compared to the previous entry
3. **View Charts**: Check out interactive line charts showing your progress over time for each measurement
4. **View History**: Browse all your past measurements, edit or delete entries as needed

## Technologies Used

- React 18
- Vite
- Tailwind CSS
- Recharts (for data visualization)
- Lucide React (for icons)
- LocalStorage (for data persistence)

## Measurement Fields

- Weight (kg)
- Chest (in)
- Waist (in)
- Hips (in)
- Left Arm (in)
- Right Arm (in)
- Left Thigh (in)
- Right Thigh (in)
- Left Calf (in)
- Right Calf (in)
- Neck (in)
- Shoulders (in)

Enjoy tracking your fitness journey! 💪
