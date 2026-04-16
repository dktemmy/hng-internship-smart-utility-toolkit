# 🛠️ Task.Flow & Utility Toolkit

![Build Status](https://img.shields.io/badge/Build-v3.0.0-blue?style=for-the-badge&logo=expo)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)
![Stage](https://img.shields.io/badge/Stage-0_Verified-white?style=for-the-badge)

A high-performance, precision utility suite and task manager built with **React Native**, **Expo**, and **TypeScript**. This toolkit combines essential daily tools and professional task tracking into a seamless mobile experience.

---

## 📱 Features

### 1. Task & Checklist Manager (New)
* **Full CRUD Lifecycle:** Create, edit, and delete tasks with a long-press contextual menu.
* **Smart Persistence:** Powered by `AsyncStorage` for 100% offline functionality.
* **Contextual Filtering:** View tasks by date via the horizontal calendar or filter by category (Work, Personal, Health).
* **Interactive States:** Toggle completion status with real-time UI synchronization.

### 2. Market & Currency Exchange
* **Real-time Rates:** Integrated with `ExchangeRate-API` for live global currency tracking.
* **Fintech UI:** Clean, large-format inputs with dynamic comma formatting and smart font scaling.

### 3. BMI Analyzer & Unit Converter
* **Health Tracking:** Full support for Metric and Imperial systems with visual range indicators.
* **Precision Conversion:** Instant, reactive results for Length, Weight, and Temperature.

### 4. Adaptive Settings
* **Preference Management:** Persistent configuration for Dark Mode and Unit Systems.

---

## 🚀 Technical Stack

| Category | Technology |
| :--- | :--- |
| **Framework** | [React Native](https://reactnative.dev/) (Expo SDK) |
| **State Management** | React Hooks (useState, useEffect) |
| **Styling** | [NativeWind](https://www.nativewind.dev/) (Tailwind CSS) |
| **Storage** | [@react-native-async-storage/async-storage](https://react-native-async-storage.github.io/async-storage/) |
| **Build Tool** | EAS (Expo Application Services) |

---

## 🎨 Design Philosophy
The **Obsidian Glass** design system focuses on a "Premium Dark" aesthetic:
* **Glass-morphism:** Subtle border opacities (`rgba(255,255,255,0.1)`) create depth without visual clutter.
* **Typography:** Heavy tracking (letter-spacing) on uppercase labels for an architectural feel.
* **Micro-interactions:** Integrated Haptic feedback on long-press actions and task completions.

---

## 📦 Installation & How to Run

Follow these steps to get the development environment running locally:

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/dktemmy/hng-internship-smart-utility-toolkit.git](https://github.com/dktemmy/hng-internship-smart-utility-toolkit.git)
    cd hng-internship-smart-utility-toolkit
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables:**
    Create a `.env` file in the root directory:
    ```env
    EXPO_PUBLIC_API_KEY=your_exchangerate_api_key_here
    EXPO_PUBLIC_API=[https://v6.exchangerate-api.com/v6](https://v6.exchangerate-api.com/v6)
    ```

4.  **Launch the App:**
    ```bash
    npx expo start
    ```
    *Scan the QR code with the **Expo Go** app (Android) or Camera app (iOS) to view the app on your physical device.*

---

## 🛠️ Build & Submission
This app is designed to be fully functional **offline**, utilizing a local-first data architecture.

### Build for Preview (Appetize.io)
To generate the production-ready APK for submission:
```bash
# Android Build
eas build --platform android --profile preview
