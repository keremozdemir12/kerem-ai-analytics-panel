# 🤖 AI Analytics Panel - Grafana Plugin

<div align="center">

![Grafana](https://img.shields.io/badge/Grafana-10.0+-orange?style=for-the-badge&logo=grafana)
![TensorFlow.js](https://img.shields.io/badge/TensorFlow.js-4.17-FF6F00?style=for-the-badge&logo=tensorflow)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue?style=for-the-badge&logo=typescript)
![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react)

**AI-Powered Analytics Panel with Trend Prediction**

*MIS 233 Final Project - Fall 2025*

</div>

---

## 👨‍💻 Developer Information

| Field | Value |
|-------|-------|
| **Developer** | **Kerem Özdemir** |
| **Student No** | 2023502084 |
| **Course** | MIS 233 - Management Information Systems |
| **Term** | Fall 2025 |
| **Project Type** | Grafana Panel Plugin |

---

## 📋 Table of Contents

- [Features](#-features)
- [Bonus Features Implemented](#-bonus-features-implemented)
- [Screenshots](#-screenshots)
- [Installation](#-installation)
- [Usage](#-usage)
- [Technical Details](#-technical-details)
- [AI Implementation](#-ai-implementation)
- [Configuration Options](#-configuration-options)
- [Demo Video](#-demo-video)
- [License](#-license)

---

## ✨ Features

### ✅ Required Features (90%)
- [x] Plugin builds successfully
- [x] Plugin loads inside Grafana
- [x] Developer name visible in plugin UI: **"Kerem Özdemir - 2023502084"**

### 🎁 Bonus Features Implemented

| Feature | Status | Description |
|---------|--------|-------------|
| **Render Real Data** | ✅ | Processes actual Grafana query data |
| **Panel Options** | ✅ | 7 configurable options (colors, modes, AI settings) |
| **Interactivity** | ✅ | Hover tooltips, click events, responsive design |
| **AI Integration** | ✅ **WOW!** | TensorFlow.js trend prediction |
| **Multiple Display Modes** | ✅ | Line Chart, Bar Chart, Data Table |
| **Statistics Display** | ✅ | Min, Max, Average, Count, Trend |
| **Responsive Design** | ✅ | Adapts to panel size |
| **Git Repository** | ✅ | Complete source code |
| **Documentation** | ✅ | Comprehensive README |
| **Demo Video** | ✅ | Included |

---

## 🖼️ Screenshots

### Main Panel View
```
┌─────────────────────────────────────────────────────────────┐
│  AI Analytics                              🧠 AI Active     │
├─────────────────────────────────────────────────────────────┤
│  [Min: 45.2] [Max: 156.8] [Avg: 98.4] [Count: 20] [📈 Up]   │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│       ●─●                            ●─ ─ ─●                │
│      /   \                          /       \               │
│     /     ●─●                      /         ● (predicted)  │
│    ●         \     ●─●─●          ●                         │
│               \   /     \        /                          │
│                ●─●       ●──●───●                           │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  ● Actual Data    ● AI Prediction (5 steps)                 │
├─────────────────────────────────────────────────────────────┤
│  ⎇ Developed by Kerem Özdemir - 2023502084 | MIS 233 F2025  │
└─────────────────────────────────────────────────────────────┘
```

---

## 🚀 Installation

### Prerequisites

- Node.js >= 18.0.0
- npm or yarn
- Docker & Docker Compose
- Git

### Step 1: Clone Repository

```bash
git clone https://github.com/keremozdemir/kerem-ai-analytics-panel.git
cd kerem-ai-analytics-panel
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Build Plugin

```bash
npm run build
```

### Step 4: Start Grafana

```bash
docker compose up -d
```

### Step 5: Access Grafana

1. Open browser: **http://localhost:3000**
2. Login credentials:
   - Username: `admin`
   - Password: `admin`
3. Create a new dashboard
4. Add panel → Search for **"AI Analytics Panel"**

---

## 📖 Usage

### Adding the Panel

1. Create or open a dashboard
2. Click **"Add panel"**
3. Select **"AI Analytics Panel"** from visualization list
4. Configure data source or use demo data

### Panel Options

| Option | Description | Default |
|--------|-------------|---------|
| Display Mode | Line Chart / Bar Chart / Table | Line Chart |
| Enable AI | Toggle TensorFlow.js predictions | On |
| Prediction Steps | Future points to predict (1-20) | 5 |
| Primary Color | Color for actual data | #3B82F6 |
| Prediction Color | Color for AI predictions | #10B981 |
| Show Statistics | Display min/max/avg/count | On |
| Show Developer Info | Display developer credit | On |

### Interactivity

- **Hover**: Shows value tooltip on data points
- **Click**: Logs point data to console (extensible)
- **Resize**: Chart adapts to panel dimensions

---

## 🔧 Technical Details

### Technology Stack

```
├── TypeScript 5.2       # Type-safe development
├── React 18.2           # UI components
├── @grafana/ui          # Grafana design system
├── @grafana/data        # Data frame processing
├── @tensorflow/tfjs     # AI/ML in browser
├── @emotion/css         # CSS-in-JS styling
├── Webpack 5            # Module bundling
└── Docker               # Containerization
```

### Project Structure

```
kerem-ai-analytics-panel/
├── src/
│   ├── module.ts                    # Plugin entry point
│   ├── types.ts                     # TypeScript definitions
│   ├── plugin.json                  # Plugin metadata
│   ├── components/
│   │   ├── AIAnalyticsPanel.tsx     # Main panel component
│   │   ├── StatsDisplay.tsx         # Statistics component
│   │   └── charts/
│   │       ├── LineChart.tsx        # Line visualization
│   │       ├── BarChart.tsx         # Bar visualization
│   │       └── DataTable.tsx        # Table visualization
│   └── utils/
│       └── aiUtils.ts               # TensorFlow.js AI logic
├── docker-compose.yml               # Grafana container setup
├── package.json                     # Dependencies
├── tsconfig.json                    # TypeScript config
└── README.md                        # This file
```

---

## 🧠 AI Implementation

### TensorFlow.js Neural Network

The plugin uses a **sequential neural network** for time-series prediction:

```typescript
// Model Architecture
Sequential Model
├── Dense Layer (16 units, ReLU activation)
├── Dense Layer (8 units, ReLU activation)  
└── Dense Layer (1 unit, linear output)

// Training Configuration
Optimizer: Adam (lr=0.01)
Loss: Mean Squared Error
Epochs: 50
Validation Split: 20%
```

### How It Works

1. **Data Extraction**: Reads time-series data from Grafana query
2. **Normalization**: Scales data to [0,1] range
3. **Window Creation**: Uses sliding window approach (size=5)
4. **Training**: Trains neural network on historical patterns
5. **Prediction**: Generates N future data points
6. **Denormalization**: Converts predictions back to original scale

### Fallback Mechanism

If TensorFlow.js fails or insufficient data exists, the plugin falls back to **linear regression**:

```typescript
// Simple linear regression
y = mx + b
where:
  m = (n∑xy - ∑x∑y) / (n∑x² - (∑x)²)
  b = (∑y - m∑x) / n
```

---

## ⚙️ Configuration Options

### Panel Editor Settings

```typescript
interface AIAnalyticsOptions {
  displayMode: 'chart' | 'bars' | 'table';  // Visualization type
  enableAI: boolean;                         // Toggle predictions
  predictionSteps: number;                   // 1-20 future points
  primaryColor: string;                      // Actual data color
  predictionColor: string;                   // Prediction color
  showStats: boolean;                        // Statistics display
  showDeveloperInfo: boolean;                // Developer credit
}
```

---

## 🎬 Demo Video

**Video Contents:**
1. Plugin installation process
2. Adding panel to dashboard
3. Configuring panel options
4. AI prediction demonstration
5. Interactive features (hover, click)
6. Different display modes
7. Developer credit visible

📹 [Watch Demo Video](./demo-video.mp4)

---

## 📊 Grading Checklist

### Required (90%)
- [x] ✅ Plugin builds successfully: `npm run build`
- [x] ✅ Plugin loads in Grafana: Visible in panel selection
- [x] ✅ Developer name visible: "Kerem Özdemir - 2023502084"

### Bonus Points Claimed
- [x] 🎁 Renders real Grafana data
- [x] 🎁 Panel configuration options (7 options)
- [x] 🎁 Interactivity (hover, click)
- [x] 🎁 Responsive design
- [x] 🎁 **AI Integration with TensorFlow.js** ⭐
- [x] 🎁 Documentation & README
- [x] 🎁 Demo video
- [x] 🎁 Git repository
- [x] 🎁 UI/UX quality

---

## 📝 License

```
MIT License

Copyright (c) 2025 Kerem Özdemir

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

---

<div align="center">

## 🎓 MIS 233 - Final Project

**Developed with ❤️ by Kerem Özdemir**

*Student No: 2023502084 | Fall 2025*

---

⭐ If this project helped you, please give it a star!

</div>
