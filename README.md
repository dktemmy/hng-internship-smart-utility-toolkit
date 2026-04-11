# 🛠️ Utility Toolkit

![Build Status](https://img.shields.io/badge/Build-v2.10.6-blue?style=for-the-badge&logo=expo)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

A high-performance, precision utility suite built with **React Native**, **Expo**, and **TypeScript**. This toolkit combines essential daily tools into a seamless, **"Obsidian Glass"** themed mobile experience.

---

## 📱 Features

### 1. Market & Currency Exchange
* **Real-time Rates:** Integrated with `ExchangeRate-API` for live global currency tracking.
* **Fintech UI:** Clean, large-format inputs with dynamic comma formatting and smart font scaling for large denominations.
* **Error Resilience:** Robust error handling with "Retry" states for spotty network conditions.

### 2. BMI Analyzer
* **Dual System Support:** Full support for both **Metric** (kg/cm) and **Imperial** (lb/in) systems.
* **Visual Feedback:** Dynamic range indicator bar and status badges based on standard clinical ranges.

### 3. Precision Unit Converter
* **Multi-Category:** Seamless switching between Length, Weight, and Temperature.
* **Instant Conversion:** Real-time results powered by reactive hooks as the user types.

### 4. Adaptive Settings
* **Preference Management:** Persistent configuration for Dark Mode and Unit Systems.
* **Security Focused:** Minimalist UI for hardware-level security keys and session management.

---

## 🚀 Technical Stack

| Category | Technology |
| :--- | :--- |
| **Framework** | [React Native](https://reactnative.dev/) (Expo SDK) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) (Strictly Typed) |
| **Styling** | [NativeWind](https://www.nativewind.dev/) (Tailwind CSS) |
| **Icons** | Material Community Icons |
| **Build Tool** | EAS (Expo Application Services) |

---

## 🎨 Design Philosophy
The **Obsidian Glass** design system focuses on high-contrast dark mode aesthetics:
* **Surfaces:** Deep surfaces (`#121212`) layered against true black backgrounds.
* **Depth:** Subtle border opacities (`rgba(255,255,255,0.08)`) to create a glass-morphism effect.
* **Accents:** High-saturation accent colors (Blue/Amber) for critical interaction points.

---

## 📦 Installation & Setup

<details>
<summary>View Step-by-Step Setup</summary>

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/dktemmy/hng-internship-smart-utility-toolkit.git]([https://github.com/your-username/utility-toolkit](https://github.com/dktemmy/hng-internship-smart-utility-toolkit).git)
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables:**
    Create a `.env` file in the root directory:
    ```env
    EXPO_PUBLIC_API_KEY=your_exchangerate_api_key_here
    EXPO_PUBLIC_API=exchangerate_base_url
    ```

4.  **Start the development server:**
    ```bash
    npx expo start
    ```
</details>

---

## 🛠️ Build Instructions
To generate a production build using EAS:

```bash
# Android
eas build --platform android --profile preview

# iOS
eas build --platform ios --profile preview
